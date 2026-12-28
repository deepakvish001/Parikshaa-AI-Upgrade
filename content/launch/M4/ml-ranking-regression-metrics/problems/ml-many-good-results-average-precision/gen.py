import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, size, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long")
    m = q if full else rng.randint(1, q)
    if kind == "long":
        lengths = [size // m] * m
    elif kind == "gaps":
        lengths = [rng.choice([0, 0, rng.randint(1, size)]) for _ in range(m)]
    else:
        lengths = [rng.randint(0, size) for _ in range(m)]
    if sum(lengths) == 0:
        lengths[rng.randrange(m)] = 1
    share = rng.choice([0.1, 0.3, 0.6, 0.9])
    rel, totals = [], []
    for n in lengths:
        bad = kind in ("none", "gaps") and rng.random() < 0.5
        row = [0 if bad else int(rng.random() < share) for _ in range(n)]
        rel += row
        extra = 0
        if kind in ("hidden", "full", "long"):
            extra = rng.randint(0, 2 * (size // m if kind == "long" else size))
        elif kind == "gaps":
            extra = rng.choice([0, 1, 5])
        elif kind == "mix":
            extra = rng.choice([0, 0, 0, 1, 3])
        totals.append(sum(row) + extra)
    k = rng.randint(1, size + 2)
    if kind == "cut":
        k = rng.randint(1, 2)
    if kind == "long":
        k = size // m // 2
    out += ["%d %d" % (m, k), " ".join(map(str, lengths)), " ".join(map(str, totals)), " ".join(map(str, rel))]
print("\n".join(out))
