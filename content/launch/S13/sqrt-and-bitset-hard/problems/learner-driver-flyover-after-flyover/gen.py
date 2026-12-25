import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
g = [["."] * n for _ in range(n)]
if kind == "mix":
    pg, pf = A[3], A[4]
    for i in range(n):
        for j in range(n):
            x = rng.randrange(1000)
            if i != j:
                g[i][j] = "G" if x < pg else "F" if x < pg + pf else "."
elif kind in ("ring", "line"):
    name = list(range(n))
    rng.shuffle(name)
    for i in range(n if kind == "ring" else n - 1):
        u, v = name[i], name[(i + 1) % n]
        if u != v:
            g[u][v] = "G"
    if kind == "line":
        for i in range(0, n - 2, 7):
            g[name[i]][name[i + 2]] = "F"
elif kind == "alone":
    pg, pf = A[3], A[4]
    for i in range(n - 1):
        for j in range(n - 1):
            x = rng.randrange(1000)
            if i != j:
                g[i][j] = "G" if x < pg else "F" if x < pg + pf else "."
elif kind == "bounce":
    # a chain of flyovers; each middle junction has a ground road to a side junction and back
    name = list(range(n))
    rng.shuffle(name)
    main = name[:(n + 1) // 2]
    side = name[(n + 1) // 2:]
    for i in range(len(main) - 1):
        g[main[i]][main[i + 1]] = "F"
    for i in range(len(side)):
        if i + 1 < len(main):
            g[main[i + 1]][side[i]] = "G"
            g[side[i]][main[i + 1]] = "G"
print(n)
for row in g:
    print("".join(row))
