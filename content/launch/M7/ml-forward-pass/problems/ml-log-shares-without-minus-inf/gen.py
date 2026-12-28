import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, c) if kind in ("full", "levels") else (rng.randint(1, n), rng.randint(1, c))
    rows, y = [], []
    for _ in range(a):
        spread = {"near": 3, "far": 10000, "mask": 20, "ties": 2}.get(kind, rng.choice([5, 900, 10000]))
        base = 0
        if kind == "levels":
            spread, base = 5, rng.choice([-9000, -500, 0, 4000, 9000])
        row = [str(rng.randint(0, 2)) if kind == "ties" else "%.3f" % (base + rng.uniform(-spread, spread)) for _ in range(b)]
        right = rng.randrange(b)
        if kind in ("mask", "mix", "full"):
            chance = 0.5 if kind == "mask" else 0.1
            row = [s if k == right or rng.random() > chance else "-inf" for k, s in enumerate(row)]
        rows.append(" ".join(row))
        y.append(right)
    out.append("%d %d" % (a, b))
    out += rows
    out.append(" ".join(map(str, y)))
print("\n".join(out))
