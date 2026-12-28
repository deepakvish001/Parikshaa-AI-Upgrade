import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "close") else rng.randint(1, n)
    if kind == "tie":
        row = [rng.choice([0.002, 0.01, 0.03, 0.2]) for _ in range(m)]
    elif kind == "small":
        row = [round(rng.random() * 0.08, 4) for _ in range(m)]
    elif kind == "close":
        base = rng.uniform(0.1, 0.9) / m
        row = [round(base * (1 + i * rng.uniform(0.2, 0.9)), 6) for i in range(m)]
        row = [min(1.0, x) for x in row]
        rng.shuffle(row)
    else:
        row = [round(rng.random() ** rng.choice([1, 1, 4]), 6) for _ in range(m)]
    out += [str(m), " ".join("%.6f" % x for x in row)]
print("\n".join(out))
