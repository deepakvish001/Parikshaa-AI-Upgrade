import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
beat = [[0] * n for _ in range(n)]
def put(i, j):
    beat[i][j], beat[j][i] = 1, 0
for i in range(n):
    for j in range(i + 1, n):
        if rng.random() < 0.5:
            put(i, j)
        else:
            put(j, i)
if kind == "order":
    for i in range(n):
        for j in range(i + 1, n):
            put(i, j)
elif kind == "back":
    for i in range(n):
        for j in range(i + 1, n):
            put(i, j)
    put(n - 1, 0)
elif kind == "path":
    for i in range(n):
        for j in range(i + 1, n):
            if j == i + 1:
                put(i, j)
            else:
                put(j, i)
elif kind in ("split", "tail"):
    cut = n // 2 if kind == "split" else 1
    for i in range(cut):
        for j in range(cut, n):
            put(i, j)
elif kind == "chain3":
    g = sorted(rng.randrange(3) for _ in range(n))
    for i in range(n):
        for j in range(i + 1, n):
            if g[i] < g[j]:
                put(i, j)
    groups = [i for i in range(n)]
    put(groups[-1], groups[0])
elif kind == "layers":
    for i in range(n):
        for j in range(i + 1, n):
            if (i < n // 3) != (j < n // 3):
                put(i, j)
            if j >= n - 1 and i == n - 2:
                put(j, i)
    if n > 3:
        put(n - 1, 0)
p = perm(n)
if kind in ("back", "tail", "layers") and rng.random() < 0.5:
    z = p.index(1)
    p[0], p[z] = p[z], p[0]
rows = [["0"] * n for _ in range(n)]
for i in range(n):
    for j in range(n):
        rows[p[i] - 1][p[j] - 1] = str(beat[i][j])
print(n)
for row in rows:
    print("".join(row))
