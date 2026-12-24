import sys

it = iter(int(x) for x in sys.stdin.read().split())
n, m = next(it), next(it)
east = [[next(it) for _ in range(m - 1)] for _ in range(n)]
south = [[next(it) for _ in range(m)] for _ in range(n - 1)]
best = 10**9
for turn in range(m):
    total = sum(east[0][:turn]) + sum(south[r][turn] for r in range(n - 1)) + sum(east[n - 1][turn:])
    best = min(best, total)
print(best)
