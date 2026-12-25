import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
par = [0, 0] + data[2:n + 1]
held = [0] + data[n + 1:2 * n + 1]
for i in range(n, 1, -1):
    held[par[i]] += held[i]
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[par[i]].append(i)
rest = data[2 * n + 1:]
out = []
for k in range(q):
    v, u = rest[2 * k], rest[2 * k + 1]
    lost = held[u] if u else 0
    above = set()
    x = u
    while x:
        above.add(x)
        x = par[x]
    total = held[v] - lost
    x = v
    moved = True
    while moved:
        moved = False
        for c in kids[x]:
            if c != u and 2 * (held[c] - (lost if c in above else 0)) > total:
                x = c
                moved = True
                break
    out.append(x)
print("\n".join(map(str, out)))
