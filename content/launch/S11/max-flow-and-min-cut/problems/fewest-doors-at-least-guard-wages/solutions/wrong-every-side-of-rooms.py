import sys


data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
doors = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
best = None
for mask in range(1 << n):
    if mask & 1 and not mask >> (n - 1) & 1:
        locked = [c for u, v, c in doors if (mask >> (u - 1) & 1) != (mask >> (v - 1) & 1)]
        value = (sum(locked), len(locked))
        best = value if best is None else min(best, value)
print(*best)
