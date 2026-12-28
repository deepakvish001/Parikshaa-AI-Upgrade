import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, d) if kind in ("full", "flat", "scales") else (rng.randint(1, n), rng.randint(1, d))
    if kind == "square":
        b = a
    base = [rng.randint(0, 9000) / 10 for _ in range(b)]
    width = [rng.choice([1, 10, 100, 1000]) for _ in range(b)]
    same = [rng.random() < (0.5 if kind in ("flat", "some") else 0.05) for _ in range(b)]
    out.append("%d %d" % (a, b))
    for _ in range(a):
        row = []
        for j in range(b):
            if same[j]:
                row.append(base[j])
            elif kind == "scales":
                row.append(round(base[j] + rng.randint(0, width[j]) / 10, 1))
            else:
                row.append(rng.randint(0, 1000) / 10)
        out.append(" ".join("%g" % v for v in row))
print("\n".join(out))
