import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
pos = 0
for _ in range(n):
    r = next(data)
    if pos + r <= 30:  # viz: roll
        pos += r
print(pos)
