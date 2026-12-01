import sys
from operator import add

# Bug: starts the map of each pair of rows empty instead of {0: 1}. The empty prefix (before
# column 1) is never stored, so every rectangle that starts at column 1 is missed.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
ans = 0
for top in range(n):
    col = [0] * m
    for bot in range(top, n):
        col = list(map(add, col, g[bot]))
        seen = {}
        pre = 0
        for c in range(m):
            pre += col[c]
            ans += seen.get(pre - k, 0)
            seen[pre] = seen.get(pre, 0) + 1
print(ans)
