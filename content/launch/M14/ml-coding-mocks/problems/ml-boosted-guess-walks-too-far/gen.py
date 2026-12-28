import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = n if full else rng.randint(1, n)
    b = d if full else rng.randint(1, d)
    m = n if full else rng.randint(1, n)
    k = rounds if full else rng.randint(1, rounds)
    rate = 0.1 if full else 1 if kind == "whole" else rng.choice([0.05, 0.1, 0.25, 0.3, 0.5, 0.9, 1])
    out.append("%d %d %d %d %g" % (a, b, m, k, rate))
    span = 400 if full else rng.choice([2, 5, 12])
    rows = [[rng.randint(-span, span) / 4 for _ in range(b)] for _ in range(a)]
    if kind == "flat":
        for row in rows:
            row[0] = 3.0
            if rng.random() < 0.7:
                row[-1] = 1.0
    out += [" ".join("%g" % v for v in row) for row in rows]
    if full:
        y = [max(-20, min(20, round(row[0] / 8 + (6 if row[-1] > 10 else -3) + rng.gauss(0, 2)))) for row in rows]
    else:
        y = [rng.randint(0, 2) if kind == "tie" else rng.randint(-20, 20) for _ in rows]
    out.append(" ".join(map(str, y)))
    for _ in range(m):
        if kind == "copy" and rng.random() < 0.5:
            row = rng.choice(rows)
        else:
            row = [(p + q) / 2 for p, q in zip(rng.choice(rows), rng.choice(rows))]
        out.append(" ".join("%g" % v for v in row))
print("\n".join(out))
