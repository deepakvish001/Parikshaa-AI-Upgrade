import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    share = rng.choice([0.1, 0.4, 0.7])
    if kind == "mostgone":
        share = 0.95
    row = []
    for _ in range(m):
        if rng.random() < share:
            row.append("nan")
        elif kind == "zeros" and rng.random() < 0.5:
            row.append("0.00")
        else:
            row.append("%.2f" % (rng.randint(0, 100000) / 100 if kind in ("full", "wide") else rng.randint(0, 900) / 100))
    if kind == "mostgone" and rng.random() < 0.3:
        row = ["nan"] * m
    out += [str(m), " ".join(row)]
print("\n".join(out))
