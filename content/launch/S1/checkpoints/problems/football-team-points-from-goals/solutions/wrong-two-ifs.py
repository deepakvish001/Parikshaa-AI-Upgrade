import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
points = 0
for _ in range(n):
    x = next(data)
    y = next(data)
    if x >= y:  # viz: match
        points += 3
    elif x == y:
        points += 1
print(points)
