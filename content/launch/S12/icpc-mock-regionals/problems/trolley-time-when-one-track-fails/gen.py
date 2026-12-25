import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = []
if kind in ("small", "unit", "heavy"):
    top = 1 if kind == "unit" else 9 if kind == "small" else 10**9
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        es.append((u, v, rng.randint(1, top)))
elif kind in ("chord", "chordheavy", "ladder", "backbone"):
    top = 10**9 if kind == "chordheavy" else 5
    p = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind == "backbone":
        # a long cheap chain with expensive shortcuts
        es = [(p[i], p[i + 1], rng.randint(1, 10)) for i in range(n - 1)]
        while len(es) < m:
            i = rng.randrange(n - 1)
            j = min(n - 1, i + rng.randint(1, max(1, n // 100)))
            es.append((p[i], p[j], rng.randint(10 * (j - i), 10 * (j - i) + 100)))
    elif kind == "ladder":
        es = [(p[i], p[i + 1], 1) for i in range(n - 1)]
        es += [(p[i], p[i + 2], 3) for i in range(n - 2)]
    else:
        es = [(p[i], p[i + 1], rng.randint(1, top)) for i in range(n - 1)]
        while len(es) < m:
            u, v = rng.sample(range(1, n + 1), 2)
            es.append((u, v, rng.randint(1, top) * (3 if top < 100 else 1)))
elif kind == "double":
    for i in range(1, n):
        es.append((i, i + 1, rng.randint(1, 4)))
    while len(es) < m:
        i = rng.randint(1, n - 1)
        es.append((i + 1, i, rng.randint(1, 6)))
elif kind == "chain":
    es = [(i, i + 1, 10**9) for i in range(1, n)]
elif kind == "ring":
    es = [(i, i + 1, 10**9) for i in range(1, n // 2)]
    es.append((n // 2, n, 10**9))
    mid = [1] + list(range(n // 2 + 1, n)) + [n]
    es += [(mid[i], mid[i + 1], 10**9) for i in range(len(mid) - 1)]
else:  # bay n is cut off
    for _ in range(m):
        u, v = rng.sample(range(1, n), 2) if n > 2 else (1, 1)
        if u != v:
            es.append((u, v, rng.randint(1, 9)))
    if not es:
        es = [(2, 1, 1)] if n == 2 else [(1, 2, 1)]
        if n == 2:
            n = 3
es = es[:m] if kind != "cut" else es
rng.shuffle(es)
print(n, len(es))
for u, v, w in es:
    print(u, v, w) if rng.random() < 0.5 else print(v, u, w)
