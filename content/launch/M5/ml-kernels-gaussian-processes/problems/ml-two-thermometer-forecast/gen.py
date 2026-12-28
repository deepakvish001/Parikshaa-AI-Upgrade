import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "dense")
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(1, m)
    span = 1000 if kind == "full" else 100 if kind == "dense" else rng.choice([5, 24, 72])
    mu, s = rng.randint(-20, 40), rng.choice([0.5, 4, 25, 100])
    ell = rng.choice([4, 10]) if big else rng.choice([0.5, 2, 6, 30])
    t = [round(rng.uniform(0, span), 2) for _ in range(a)]
    if kind == "same":
        t = [rng.randint(0, 3) for _ in range(a)]
    noise = [round(rng.choice([0.01, 0.25, 2, 30]) * rng.uniform(1, 2), 3) for _ in range(a)]
    y = [round(max(-50, min(60, mu + rng.gauss(0, s ** 0.5) + rng.gauss(0, 1))), 2) for _ in range(a)]
    q = [round(rng.uniform(0, span * 1.0), 2) for _ in range(b)]
    if kind == "same":
        q = [rng.choice(t) for _ in range(b)]
    if kind == "away":
        q = [round(rng.uniform(200, 1000), 2) if rng.random() < 0.5 else x for x in q]
    out.append("%d %d %g %g %g %g" % (a, b, mu, s, ell, rng.choice([0.01, 0.5, 3, 100])))
    for row in (t, y, noise, q):
        out.append(" ".join("%g" % x for x in row))
print("\n".join(out))
