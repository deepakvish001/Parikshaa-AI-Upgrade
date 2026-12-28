import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "many") else rng.randint(1, n)
    H, d, e = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    if kind == "full":
        H, d, e = 4, 4, 4
    if kind == "many":
        H, d, e = 3, 2, 4
    start = 0 if kind == "zero" else rng.choice([0.2, 0.35, 0.5, 0.8, 0.95])
    top = 50 if kind in ("huge", "full") else 2
    digits = 1 if n > 60 else 2
    out.append("%d %d %d %d %g" % (N, H, d, e, start))
    for rows, cols, size in ((H, 4 * d, 1), (N, 2 * H * d, top), (N, 2 * H * d, top), (N, H * e, 50)):
        for _ in range(rows):
            out.append(" ".join("%g" % round(rng.uniform(-size, size), 2 if size == 1 else digits) for _ in range(cols)))
print("\n".join(out))
