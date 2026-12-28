import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, height, width, pad, views, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for q in range(t):
    if kind == "full":
        m, H, W, P, V = n, height, width, pad, views
    else:
        m, H, W, P, V = rng.randint(1, n), rng.randint(1, height), rng.randint(1, width), rng.randint(0, pad), rng.randint(1, views)
    k = rng.randint(2, 5)
    big = kind == "loud"
    out.append("%d %d %d %d %d %d" % (m, H, W, P, V, k))
    for _ in range(m):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(H * W)))
    for _ in range(m):
        row = []
        for _ in range(V):
            flip = 1 if kind == "mirror" else rng.randint(0, 1)
            row += [rng.randint(0, 2 * P), rng.randint(0, 2 * P), flip]
        out.append(" ".join(map(str, row)))
    top = 20.0 if big else 3.0 / (255 * (H * W) ** 0.5)
    for _ in range(k):
        out.append(" ".join("%.5f" % rng.uniform(-top, top) for _ in range(H * W)))
    out.append(" ".join("%.3f" % rng.uniform(-1, 1) for _ in range(k)))
print("\n".join(out))
