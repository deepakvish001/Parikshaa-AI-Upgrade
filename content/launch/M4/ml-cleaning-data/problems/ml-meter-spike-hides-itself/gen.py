import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def mid(v):
    v = sorted(v)
    h = len(v) // 2
    return v[h] if len(v) % 2 else (v[h - 1] + v[h]) / 2


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "many")
    m = n if full else rng.randint(1, n)
    base, wide = (50000, 9000) if full else rng.choice([(5, 2), (40, 6), (900, 90)])
    xs = [max(0, min(100000, round(rng.gauss(base, wide / 2)))) for _ in range(m)]
    if kind == "flat":
        xs = [base if rng.random() < 0.7 else x for x in xs]
    if kind == "equal":
        xs = [base] * m
    bad = {"spike": 1, "flat": 1, "low": 2, "two": 2, "full": 50, "many": m // 4}.get(kind, 0)
    for _ in range(bad):
        i = rng.randrange(m)
        xs[i] = 0 if kind == "low" else min(100000, base * rng.choice([2, 3, 10]) + rng.randint(0, 9))
    mu = sum(xs) / m
    sd = (sum((x - mu) ** 2 for x in xs) / m) ** 0.5
    c = mid(xs)
    d = mid([abs(x - c) for x in xs])
    limit = rng.choice([50, 100, 150, 200, 250, 300, 350])
    different = set(xs)
    scores = ([abs(x - mu) / sd for x in different] if sd else []) + ([0.6745 * abs(x - c) / d for x in different] if d else [])
    while any(abs(s - limit / 100) < 0.000003 for s in scores):
        limit += 1
    out += ["%d %.2f" % (m, limit / 100), " ".join(map(str, xs))]
print("\n".join(out))
