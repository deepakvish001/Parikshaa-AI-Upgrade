import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, a, b, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    p, q, w = (a, b, d) if full else (rng.randint(1, a), rng.randint(1, b), rng.randint(1, d))
    if kind == "one":
        q = 1
    cols = []
    for j in range(w):
        base, wide = rng.randint(100, 500), rng.choice([2, 20, 100])
        flat = kind == "flat" and rng.random() < 0.6
        shift = rng.choice([0, 0, 150, 400])
        old = [base] * p if flat else [base + rng.randint(-wide, wide) for _ in range(p)]
        new = [base + shift + rng.randint(-wide, wide) for _ in range(q)]
        cols.append(old + new)
    rows = [list(r) for r in zip(*cols)]
    if kind == "twin":
        for i in range(p, p + q):
            if rng.random() < 0.6:
                rows[i] = rows[rng.randrange(p)]
    out.append("%d %d %d" % (p, q, w))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
