import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
pos = 0
for _ in range(n):
    r = next(data)
    pos = min(30, pos + r)
print(pos)
