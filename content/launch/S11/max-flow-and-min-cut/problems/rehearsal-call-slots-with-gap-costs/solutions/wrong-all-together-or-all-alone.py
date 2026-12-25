import sys

data = list(map(int, sys.stdin.read().split()))
n, k, m = data[:3]
cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
rest = data[3 + n * k:]
pairs = [rest[3 * i:3 * i + 3] for i in range(m)]
own = [row.index(min(row)) for row in cost]
alone = sum(min(row) for row in cost) + sum(w * abs(own[u - 1] - own[v - 1]) for u, v, w in pairs)
together = min(sum(row[t] for row in cost) for t in range(k))
print(min(alone, together))
