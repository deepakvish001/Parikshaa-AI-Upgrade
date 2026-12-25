import sys
near, far, free_throws = map(int, sys.stdin.read().split())
points = 0
for value, times in ((2, near), (3, far), (1, free_throws)):
    for _ in range(times):
        points = points + value
sys.stdout.write('Points: ' + str(points) + chr(10))
