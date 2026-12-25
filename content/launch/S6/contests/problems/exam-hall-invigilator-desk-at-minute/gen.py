import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
es = []
s = None
t = None
if kind == "path":
    es = [(i, i + 1) for i in range(1, n)]
    s = 1
elif kind == "tail":
    es = [(i, i + 1) for i in range(1, n)] + [(n, n - 2)]
    s = 1
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)]
    s = rng.randint(1, n)
elif kind == "ring":
    es = [(i, i % n + 1) for i in range(1, n + 1)] if n > 2 else [(1, 2)]
    s = rng.randint(1, n)
elif kind == "alone":
    s = rng.randint(1, n)
    others = [v for v in range(1, n + 1) if v != s]
    while len(es) < m and len(others) > 1:
        es.append(tuple(rng.sample(others, 2)))
elif kind == "bipartite":
    half = max(1, n // 2)
    for i in range(2, n + 1):
        side = i <= half
        es.append((i, rng.randint(half + 1, n) if side and half < n else rng.randint(1, half)))
    while len(es) < m and half < n:
        es.append((rng.randint(1, half), rng.randint(half + 1, n)))
    es = [(a, b) for a, b in es if a != b]
elif kind == "split":
    half = max(2, n // 2)
    es = [(i, i + 1) for i in range(1, half)]
    es += [(i, i + 1) for i in range(half + 1, n)]
else:
    while len(es) < m:
        es.append(tuple(rng.sample(range(1, n + 1), 2)) if n > 1 else None)
        if n < 2:
            es = []
            break
es = es[:m]
if s is None:
    s = rng.randint(1, n)
if t is None:
    mode = A[4]
    if mode == "zero":
        t = 0
    elif mode == "small":
        t = rng.randint(1, max(1, n))
    elif mode == "near":
        t = max(0, n + rng.randint(-2, 2))
    elif mode == "even":
        t = 10**18
    elif mode == "odd":
        t = 10**18 - 1
    else:
        t = rng.randint(0, 2 * n)
name = perm(n)
print(n, len(es), name[s - 1], t)
rng.shuffle(es)
for a, b in es:
    if rng.random() < 0.5:
        a, b = b, a
    print(name[a - 1], name[b - 1])
