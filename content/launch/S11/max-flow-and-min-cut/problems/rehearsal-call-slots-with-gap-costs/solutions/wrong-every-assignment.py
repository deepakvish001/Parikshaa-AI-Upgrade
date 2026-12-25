import sys
from itertools import product

data = list(map(int, sys.stdin.read().split()))
n, k, m = data[:3]
cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
rest = data[3 + n * k:]
pairs = [rest[3 * i:3 * i + 3] for i in range(m)]
best = None
for slot in product(range(k), repeat=n):
    total = sum(cost[i][slot[i]] for i in range(n))
    total += sum(w * abs(slot[u - 1] - slot[v - 1]) for u, v, w in pairs)
    if best is None or total < best:
        best = total
print(best)
