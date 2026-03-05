freethrow.onOverlapHoop(function () {
    freethrow.changeScoreAddPoint(1)
    freethrow.destroyBall()
})
freethrow.onA(function () {
    freethrow.throwBall()
})
freethrow.setCourt()
freethrow.addPlayer(throw_imgs.dunk)
freethrow.addHoop()
freethrow.gameCountdown(30)
