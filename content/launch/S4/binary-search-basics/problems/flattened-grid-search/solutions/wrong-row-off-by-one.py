import sys
from bisect import bisect_left

# Bug: picks the shelf as the first shelf whose first code is >= x. Unless x is the first code of a shelf,
# x lives on the shelf before that one, so the slot search looks on the wrong shelf.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
g = [[int(data[3 + r * m + c]) for c in range(m)] for r in range(n)]
firsts = [row[0] for row in g]
out = []
for t in range(q):
    x = int(data[3 + n * m + t])
    r = bisect_left(firsts, x)
    if r == n:
        r = n - 1
    c = bisect_left(g[r], x)
    out.append(f"{r + 1} {c + 1}" if c < m and g[r][c] == x else "-1")
sys.stdout.write("\n".join(out) + "\n")
