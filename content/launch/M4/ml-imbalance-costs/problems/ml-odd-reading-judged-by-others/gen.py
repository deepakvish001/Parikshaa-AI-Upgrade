import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    dd = d if full else rng.randint(1, d)
    nn = n if full else rng.randint(3, n)
    ridge = rng.randint(1, 5)
    if kind == "plain":
        nn, ridge = rng.randint(4 * dd + 6, 4 * dd + 6 + n), 0
    if kind == "heavy":
        ridge = rng.randint(20, 100)
    if kind == "spike":
        ridge = 1
    mix = [[rng.uniform(-1, 1) for _ in range(dd)] for _ in range(dd)]
    rows = []
    for _ in range(nn):
        u = [rng.gauss(0, 7) for _ in range(dd)]
        if kind == "plain":
            row = [u[j] + 0.8 * u[0] * (j > 0) for j in range(dd)]
        else:
            row = [5 + sum(m * v for m, v in zip(mix[j], u)) for j in range(dd)]
        rows.append([max(-30, min(30, round(v))) for v in row])
    if kind == "flat":
        j = rng.randrange(dd)
        for r in rows:
            r[j] = 4
    if kind == "spike":
        base = [rng.randint(-30, -26) for _ in range(dd)]
        rows = [[v + (rng.random() < 0.2) for v in base] for _ in range(nn)]
        rows[rng.randrange(nn)] = [30] * dd
    out.append("%d %d %d" % (nn, dd, ridge))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
