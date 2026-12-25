import sys


data = list(map(int, sys.stdin.read().split()))
n = data[0]
p = [0, 0] + data[1::3]
w = [0, 0] + data[2::3]
d = [0, 0] + data[3::3]
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[p[v]].append(v)
latest = [0] * (n + 1)
def tour(v):
    total, stack = 0, [v]
    while stack:
        u = stack.pop()
        for c in kids[u]:
            total += 2 * w[c]
            stack.append(c)
    return total
for v in range(n, 0, -1):
    limit = d[v] if v > 1 else 10**18
    branches = [(latest[c] + w[c] + tour(c), c) for c in kids[v]]
    used = 0
    for _, c in sorted(branches):
        limit = min(limit, latest[c] - w[c] - used)
        used += tour(c) + 2 * w[c]
    latest[v] = limit
print(max(latest[1], -1))
