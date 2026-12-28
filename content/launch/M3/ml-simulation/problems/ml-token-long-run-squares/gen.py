import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2 if kind in ("swap", "ring") else 1, n)
    c = [[0] * m for _ in range(m)]
    if kind == "swap":
        for i in range(m - 1):
            c[i][i + 1] = rng.randint(1, 4)
            c[i + 1][i] = rng.randint(1, 4)
        for i in range(m):
            for j in range(m):
                if (i + j) % 2 and rng.random() < 0.2:
                    c[i][j] = rng.randint(1, 9)
    elif kind == "path":
        for i in range(m):
            c[i][max(0, i - 1)] += 1
            c[i][min(m - 1, i + 1)] += 1
    else:
        order = perm(m)
        order = [x - min(order) for x in order]
        for i in range(m):
            c[order[i]][order[(i + 1) % m]] = rng.randint(1, 9)
        for i in range(m):
            for j in range(m):
                if kind != "ring" and rng.random() < (0.7 if kind == "full" else 0.4):
                    c[i][j] += rng.randint(1, 60)
                elif kind == "ring" and i == j:
                    c[i][j] = rng.randint(0, 9)
    out.append("%d %d" % (m, rng.randrange(m)))
    out += [" ".join(map(str, row)) for row in c]
print("\n".join(out))
