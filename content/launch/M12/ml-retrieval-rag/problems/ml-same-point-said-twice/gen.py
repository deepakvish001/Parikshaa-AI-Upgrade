import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    dim = d if kind == "full" else rng.randint(1, d)
    take = min(m, k) if kind == "full" else rng.randint(1, min(m, k))
    big = {"small": 2, "signs": 1, "copies": 9, "zeros": 3, "sizes": 20, "full": 999}[kind]
    lam = rng.choice([0, 0.3, 0.5, 0.5, 0.62, 0.8, 1]) if kind != "full" else rng.choice([0.35, 0.6])
    query = [rng.randint(-big, big) for _ in range(dim)]
    rows = []
    for _ in range(m):
        r = [rng.randint(-big, big) for _ in range(dim)]
        if kind == "copies" and rows and rng.random() < 0.6:
            f = rng.randint(1, 5)
            r = [x * f for x in rng.choice(rows)]
        if kind == "full" and rows and rng.random() < 0.3:
            r = list(rng.choice(rows))
        if kind == "zeros" and rng.random() < 0.4:
            r = [0] * dim
        if kind == "sizes" and rng.random() < 0.5:
            r = [x * 50 for x in r]
        rows.append(r)
    if kind == "copies" and max(abs(x) for r in rows for x in r) > 1000:
        rows = [[max(-1000, min(1000, x)) for x in r] for r in rows]
    if kind == "zeros" and rng.random() < 0.3:
        query = [0] * dim
    out += ["%d %d %d %s" % (m, dim, take, lam), " ".join(map(str, query))]
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
