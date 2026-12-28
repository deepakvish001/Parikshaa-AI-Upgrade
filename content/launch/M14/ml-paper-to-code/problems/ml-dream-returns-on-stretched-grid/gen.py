import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, U, B, H, K, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        u, b, h, k, a = U, B, H, K, 6
    else:
        u, b, h, k, a = rng.randint(1, U), rng.randint(1, B), rng.randint(1, H), rng.randint(2, K), rng.randint(2, 5)
    Z = rng.choice([1, 2]) if kind == "outside" else rng.choice([3, 5, 8, 10])
    out.append("%d %d %d %d %d" % (u, b, h, k, a))
    decay = rng.choice([0, 0.5, 0.9, 0.99])
    out.append("%g %g %g %g %g" % (Z, rng.choice([0.9, 0.99, 0.997]), rng.choice([0, 0.5, 0.95, 1]), decay, rng.choice([0.0003, 0.05, 0.5])))
    size = {"tiny": 0.05, "outside": 4, "big": 7}.get(kind) or rng.choice([0.3, 1, 3])
    wide = 15 if kind == "sharp" else 1.5
    for _ in range(u):
        for _ in range(b):
            out.append(" ".join("%.3f" % max(-10, min(10, rng.gauss(0, size))) for _ in range(h)))
        for _ in range(b):
            out.append(" ".join("%.3f" % (rng.choice([-9, 9]) if kind == "ends" else rng.gauss(2, 2)) for _ in range(h)))
        for _ in range(b * (h + 1)):
            mid = (k - 1) / 2 + rng.gauss(0, k / 8)
            pull = 0.4 if kind == "tiny" else 0.1
            out.append(" ".join("%.2f" % max(-50, min(50, rng.gauss(0, wide) - pull * abs(i - mid))) for i in range(k)))
        for _ in range(b * h):
            out.append(" ".join(["%.2f" % max(-50, min(50, rng.gauss(0, wide))) for _ in range(a)] + [str(rng.randrange(a))]))
print("\n".join(out))
