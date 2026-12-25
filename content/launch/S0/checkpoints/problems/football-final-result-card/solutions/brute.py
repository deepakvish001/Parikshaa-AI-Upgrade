import sys
a, b, x, y = sys.stdin.read().split()
goals = 0
for n in (int(x), int(y)):
    for _ in range(n):
        goals += 1
sys.stdout.write(' '.join([a, x, '-', y, b]) + chr(10))
sys.stdout.write('Total goals: ' + str(goals) + chr(10))
