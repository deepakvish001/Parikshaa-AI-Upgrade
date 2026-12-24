import sys
from itertools import product

data = list(map(int, sys.stdin.read().split()))
n, walk = data[0], data[1]
rows = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
best = None
for plan in product(range(3), repeat=n):
    if len(set(plan)) < 3:
        continue
    total = sum(rows[i][h] for i, h in enumerate(plan))
    total -= walk * sum(plan[i] != plan[i - 1] for i in range(1, n))
    best = total if best is None else max(best, total)
print(best)
