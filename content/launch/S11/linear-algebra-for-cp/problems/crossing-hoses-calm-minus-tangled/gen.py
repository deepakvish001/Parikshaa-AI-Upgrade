import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
g = [[0] * n for _ in range(n)]
if kind == "random":
    g = [[1 if rng.random() < 0.6 else 0 for _ in range(n)] for _ in range(n)]
elif kind == "dense":
    g = [[1 if rng.random() < 0.9 else 0 for _ in range(n)] for _ in range(n)]
elif kind == "sparse":
    p = perm(n)
    for i in range(n):
        g[i][p[i] - 1] = 1
        g[i][rng.randrange(n)] = 1
elif kind == "perm":
    p = perm(n)
    for i in range(n):
        g[i][p[i] - 1] = 1
elif kind == "antidiag":
    for i in range(n):
        g[i][n - 1 - i] = 1
elif kind == "offdiag":
    g = [[1 if i != j else 0 for j in range(n)] for i in range(n)]
elif kind == "full":
    g = [[1] * n for _ in range(n)]
elif kind == "upper":
    g = [[1 if j >= i else 0 for j in range(n)] for i in range(n)]
    rng.shuffle(g)
elif kind == "twin":
    g = [[1 if rng.random() < 0.7 else 0 for _ in range(n)] for _ in range(n)]
    if n > 1:
        g[n - 1] = g[0][:]
elif kind == "zerodiag":
    g = [[1 if i != j and rng.random() < 0.7 else 0 for j in range(n)] for i in range(n)]
print(n)
for row in g:
    print("".join(map(str, row)))
