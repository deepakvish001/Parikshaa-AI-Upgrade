import sys
target, scored, overs, bowled = map(int, sys.stdin.read().split())
rest = 0
for _ in range(scored, target):
    rest += 1
balls = 0
for ball in range(overs):
    balls += 6
for _ in range(bowled):
    balls -= 1
sys.stdout.write('Runs needed: ' + str(rest) + chr(10))
sys.stdout.write('Balls left: ' + str(balls) + chr(10))
