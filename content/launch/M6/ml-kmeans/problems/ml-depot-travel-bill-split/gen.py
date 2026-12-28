import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, span, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    q = k if kind == "full" else rng.randint(1, k)
    w = d if kind == "full" else rng.randint(1, d)
    homes = [[rng.uniform(-span, span) for _ in range(w)] for _ in range(q)]
    if kind == "skew":
        owner = [0 if rng.random() < 0.8 else rng.randrange(q) for _ in range(m)]
    else:
        owner = [rng.randrange(q) for _ in range(m)]
    rows = []
    for j in owner:
        if kind in ("full", "skew", "near"):
            rows.append([min(100.0, max(-100.0, h + rng.gauss(0, span / 10))) for h in homes[j]])
        else:
            rows.append([rng.uniform(-span, span) for _ in range(w)])
    if kind == "same":
        rows = [rows[0]] * m
    out.append("%d %d %d" % (m, q, w))
    out += [" ".join("%.2f" % v for v in r) for r in rows]
    out.append(" ".join(map(str, owner)))
print("\n".join(out))
