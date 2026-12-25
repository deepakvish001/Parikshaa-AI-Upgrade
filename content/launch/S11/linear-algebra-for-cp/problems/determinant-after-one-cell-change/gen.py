import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
P = 998244353
hi = 3 if kind.startswith("s-") else P - 1
a = [arr(n, 0, hi) for _ in range(n)]


def mix(rows, count):
    # make the last `count` rows combinations of the others, then shuffle rows and columns
    for t in range(n - count, n):
        cs = [rng.randint(0, 3) for _ in range(n - count)]
        rows[t] = [sum(c * rows[i][j] for i, c in enumerate(cs)) % P for j in range(n)]
    rng.shuffle(rows)
    order = perm(n)
    return [[r[j - 1] for j in order] for r in rows]


if kind.endswith("drop1"):
    a = mix(a, 1)
elif kind.endswith("drop2"):
    a = mix(a, min(2, n))
elif kind.endswith("zero"):
    a = [[0] * n for _ in range(n)]
elif kind.endswith("zerocol"):
    c = rng.randrange(n)
    for r in a:
        r[c] = 0
elif kind.endswith("zerorow"):
    a[rng.randrange(n)] = [0] * n
elif kind.endswith("perm"):
    p = perm(n)
    a = [[1 if j == p[i] - 1 else 0 for j in range(n)] for i in range(n)]
elif kind.endswith("sparse"):
    a = [[rng.randrange(1, P) if rng.random() < 0.2 else 0 for _ in range(n)] for _ in range(n)]
elif kind.endswith("chain"):
    a = [[1 if j == i + 1 else 0 for j in range(n)] for i in range(n)]
print(n, q)
for r in a:
    print(*r)
for _ in range(q):
    i, j = rng.randint(1, n), rng.randint(1, n)
    v = rng.randint(0, hi)
    if rng.random() < 0.1:
        v = a[i - 1][j - 1]
    print(i, j, v)
