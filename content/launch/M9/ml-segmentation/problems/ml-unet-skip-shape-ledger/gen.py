import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    K = rng.choice([1, 3, 5, 7])
    P = rng.randint(0, (K - 1) // 2)
    if kind == "open":
        K = rng.choice([3, 5, 7])
        P = rng.randint(0, (K - 1) // 2 - 1)
    if kind == "same":
        P = (K - 1) // 2
    D = rng.randint(1, 6 if kind != "shallow" else 2)
    if kind == "deep":
        D = 6
    H, W = rng.randint(1, top), rng.randint(1, top)
    B = rng.randint(1, 128) if top > 1000 else rng.randint(1, 9)
    out.append("%d %d %d %d %d %d %d %d" % (H, W, rng.randint(1, 100 if top > 1000 else 5), B, D, K, P, rng.randint(1, 100 if top > 1000 else 6)))
print("\n".join(out))
