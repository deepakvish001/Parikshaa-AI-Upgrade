import sys

it = iter(int(x) for x in sys.stdin.read().split())
n, m = next(it), next(it)
east = [[next(it) for _ in range(m - 1)] for _ in range(n)]
south = [[next(it) for _ in range(m)] for _ in range(n - 1)]
r = c = total = 0
while r < n - 1 or c < m - 1:
    if r == n - 1 or (c < m - 1 and east[r][c] <= south[r][c]):
        total += east[r][c]
        c += 1
    else:
        total += south[r][c]
        r += 1
print(total)
