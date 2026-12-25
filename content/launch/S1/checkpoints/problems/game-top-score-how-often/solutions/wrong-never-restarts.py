import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
best = next(data)
times = 1
for _ in range(n - 1):
    s = next(data)
    if s > best:  # viz: see
        best = s
        times += 1
    elif s == best:
        times += 1
print(best, times)
