import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, C, H, W, O = 3, 24, 45, 60, 7
    elif kind == "deep":
        N, C, H, W, O = 2, 64, 25, 60, 20
    elif kind == "long":
        N, C, H, W, O = 1, 8, 125, 200, 2
    elif kind == "many":
        N, C, H, W, O = 64, 5, 12, 50, 1
    else:
        N, C, O = rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 4)
        H, W = rng.randint(1, 5), rng.randint(1, 5)
        if kind == "square":
            W = H = rng.randint(2, 4)
            C = O = rng.randint(2, 4)
        if kind == "row":
            H, W = rng.choice([(1, rng.randint(2, 7)), (rng.randint(2, 7), 1)])
            C = rng.randint(2, 4)
    out.append("%d %d %d %d %d" % (N, C, H, W, O))
    for _ in range(N * C * H):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(W)))
    for _ in range(O):
        out.append(" ".join("%.1f" % (rng.randint(-100, 100) / 10) for _ in range(C)))
    out.append(" ".join("%.1f" % (rng.randint(-100, 100) / 10) for _ in range(O)))
print("\n".join(out))
