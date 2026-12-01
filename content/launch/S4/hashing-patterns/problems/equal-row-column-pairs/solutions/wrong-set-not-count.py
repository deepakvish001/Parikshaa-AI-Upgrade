import sys

# Mistake: keeps the rows in a set, so a column that equals 3 identical rows adds 1, not 3.
data = sys.stdin.buffer.read().split()
n = int(data[0])
g = [[data[1 + r * n + c].decode() for c in range(n)] for r in range(n)]
rows = set(" ".join(g[r]) for r in range(n))
pairs = 0
for c in range(n):
    if " ".join(g[r][c] for r in range(n)) in rows:
        pairs += 1
print(pairs)
