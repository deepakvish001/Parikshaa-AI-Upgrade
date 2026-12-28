import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, W, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "long")
    v = V if fixed else rng.randint(2, V)
    w = W if fixed else rng.randint(1, W)
    n = L if fixed else rng.randint(1, L)
    start, end = rng.sample(range(v), 2)
    alpha = rng.choice([0, 0.5, 0.7, 1, 1.25, 2]) if not fixed else rng.choice([0.6, 0.75, 1])
    out.append("%d %d %d %d %d %s" % (v, start, end, w, n, alpha))
    for a in range(v):
        if kind == "tie":
            row = [-rng.randint(1, 3) for _ in range(v)]
        elif kind == "same":
            row = [-7] * v
        else:
            row = [-rng.randint(1, 900) for _ in range(v)]
        if kind == "long":
            row[end] = -rng.randint(150, 260)
            for b in rng.sample(range(v), 3):
                if b != end:
                    row[b] = -rng.randint(60, 90)
        if kind == "noend":
            row[end] = -5000
        out.append(" ".join(map(str, row)))
print("\n".join(out))
