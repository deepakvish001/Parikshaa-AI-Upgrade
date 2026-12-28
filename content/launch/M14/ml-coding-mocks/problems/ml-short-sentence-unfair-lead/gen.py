import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, beam, longest, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    v = size if full else rng.randint(2, size)
    b = beam if full else rng.randint(1, beam)
    k = longest if full else rng.randint(1, longest)
    alpha = rng.choice([0, 1]) if kind == "tie" else rng.choice([0, 0.5, 0.7, 1, 1.25, 2])
    if full:
        alpha = 0.7
    out.append("%d %d %d %g" % (v, b, k, alpha))
    for a in range(v):
        row = []
        for w in range(v):
            if kind == "tie":
                x = -rng.randint(1, 3)
            elif kind == "full":
                x = -rng.randint(5000, 90000) / 10000
            else:
                x = -rng.randint(100, 40000) / 10000
            if w == 0 and kind in ("long", "full"):
                x = -20 if rng.random() < 0.7 else x - 3
            if w == 0 and kind == "short":
                x = x / 8
            row.append(x)
        out.append(" ".join("%g" % round(x, 4) for x in row))
print("\n".join(out))
