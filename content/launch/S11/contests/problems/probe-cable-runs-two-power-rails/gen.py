import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, seed = A[1], A[2], A[3], A[0]


def cross():
    half = max(1, n // 2)
    return (rng.randint(1, half), rng.randint(half + 1, n))


def anyof():
    return tuple(rng.sample(range(1, n + 1), 2))


def tree():
    return [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]


if kind == "random":
    es = [anyof() for _ in range(m)]
elif kind == "bip":
    es = [cross() for _ in range(m)]
elif kind == "mostly":
    es = [anyof() if rng.random() < 0.05 else cross() for _ in range(m)]
elif kind == "treerep":
    base = tree()
    es = [base[i % len(base)] for i in range(m)]
elif kind == "treerand":
    base = tree()
    es = [rng.choice(base) for _ in range(m)]
elif kind == "star":
    es = [(1, i % (n - 1) + 2) for i in range(m)]
elif kind == "path":
    es = [(i % (n - 1) + 1, i % (n - 1) + 2) for i in range(m)]
elif kind == "ring":
    es = [(i % n + 1, (i + 1) % n + 1) for i in range(m)]
elif kind == "tri":
    base = tree()
    es = [base[i % len(base)] for i in range(m)]
    for i in range(3, m, max(4, m // 6)):
        es[i] = anyof()
elif kind == "lateodd":
    es = [(1, i % (n - 1) + 2) for i in range(m)]
    es[-1] = (2, 3)
    es[m // 2] = (n - 1, n)
elif kind == "miss":
    es = [(rng.randint(1, max(1, (n - 1) // 2)), rng.randint((n - 1) // 2 + 1, n - 1)) for _ in range(m)]
elif kind == "lastjoin":
    es = [(1, i % (n - 2) + 2) for i in range(m - 1)] + [(1, n)]
elif kind == "firstjoin":
    es = [(1, n)] + [(1, i % (n - 2) + 2) for i in range(m - 1)]
else:
    es = [(1, 2)] * m
es = es[:m]
name = list(range(1, n + 1))
if seed % 2 == 0:
    rng.shuffle(name)
print(n, len(es))
for u, v in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])
