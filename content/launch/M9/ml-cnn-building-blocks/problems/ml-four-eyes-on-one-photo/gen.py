import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    low, high, top = -9, 9, 3
    if kind == "full":
        N, C, H, W, outs = 1, 55, 25, 29, (1, 32, 32, 1)
    elif kind == "pile":
        N, C, H, W, outs = 12, 12, 13, 17, (4, 8, 6, 3)
    elif kind == "large":
        N, C, H, W, outs = 1, 10, 64, 60, (2, 5, 6, 2)
        low, high = -2, 2
    else:
        N, C, H, W = rng.randint(1, 2), rng.randint(1, 3), rng.randint(1, 5), rng.randint(1, 5)
        outs = tuple(rng.randint(1, 3) for _ in range(4))
        if kind == "ties":
            low, high = rng.choice(((0, 1), (-1, 0), (1, 2), (-2, -2)))
        if kind == "dark":
            low, high = -9, -1
        if kind == "line":
            H, W = rng.choice(((1, W), (H, 1)))
    out.append(" ".join(map(str, (N, C, H, W) + outs)))
    for _ in range(N * C * H):
        out.append(" ".join(str(rng.randint(low, high)) for _ in range(W)))
    for O, k in zip(outs, (1, 3, 5, 1)):
        for _ in range(O * C * k):
            out.append(" ".join(str(rng.randint(-top, top)) for _ in range(k)))
    for _ in range(N * sum(outs) * H):
        out.append(" ".join(str(rng.randint(-9, 9)) for _ in range(W)))
print("\n".join(out))
