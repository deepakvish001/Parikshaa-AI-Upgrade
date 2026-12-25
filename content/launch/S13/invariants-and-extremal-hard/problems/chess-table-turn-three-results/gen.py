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


def win(i, j):
    g[i][j], g[j][i] = 1, 0


for i in range(n):
    for j in range(i + 1, n):
        if kind == "random":
            win(*((i, j) if rng.randint(0, 1) else (j, i)))
        elif kind in ("down", "nearly"):
            win(i, j)
        elif kind == "up":
            win(j, i)
        elif kind == "even":
            win(*((i, j) if (j - i) * 2 < n else (j, i)))
        elif kind == "strong":
            win(*((i, j) if rng.randint(1, 10) > 2 else (j, i)))
        elif kind == "weak":
            win(*((i, j) if rng.randint(1, 10) <= 2 else (j, i)))
        elif kind == "blocks":
            same = i * 4 // n == j * 4 // n
            win(*((i, j) if (rng.randint(0, 1) if same else True) else (j, i)))
        elif kind == "chain":
            win(*((i, j) if j == i + 1 else (j, i)))
if kind == "nearly":
    for _ in range(max(1, n // 3)):
        i = rng.randrange(n)
        j = rng.randrange(n)
        if i != j:
            win(i, j)
if kind in ("even", "chain") and A[0] % 2:
    p = perm(n)
    g = [[g[p[i] - 1][p[j] - 1] for j in range(n)] for i in range(n)]
print(n)
for row in g:
    print("".join(map(str, row)))
