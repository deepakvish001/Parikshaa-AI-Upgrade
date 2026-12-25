import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
best = 0
times = 0
for _ in range(n):
    s = next(data)
    if s > best:  # viz: see
        best = s
        times = 1
    elif s == best:
        times += 1
print(best, times)
