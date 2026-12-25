import sys

d = sys.stdin.read().split()
n, m = int(d[0]), int(d[1])
g = [[] for _ in range(n + 1)]
for i in range(m):
    u, v = int(d[2 + 2 * i]), int(d[3 + 2 * i])
    g[u].append(v)
    g[v].append(u)
seen = [[False, False] for _ in range(n + 1)]
seen[1][0] = True
todo = [(1, 0)]
for u, p in todo:
    for v in g[u]:
        if not seen[v][1 - p]:
            seen[v][1 - p] = True
            todo.append((v, 1 - p))
print("".join("B" if x and y else ("R" if y else "L") for x, y in seen[1:]))
