import sys


data = list(map(int, sys.stdin.read().split()))
n, value = data[0], data[1:]
best = 0
for mask in range(1 << n):
    if mask & (mask >> 1) & (mask >> 2):
        continue
    best = max(best, sum(value[i] for i in range(n) if mask >> i & 1))
print(best)
