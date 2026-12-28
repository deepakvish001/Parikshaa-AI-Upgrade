import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, C, H, W, M, kh, kw, stride, pad = 8, 16, 20, 20, 40, 7, 7, 1, 0
    elif kind == "wide":
        N, C, H, W, M, kh, kw, stride, pad = 2, 3, 48, 50, 20, 9, 8, 1, 4
    else:
        N, C, M = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
        H, W = rng.randint(1, 6), rng.randint(1, 6)
        pad = rng.randint(0, 2) if kind != "plain" else 0
        kh, kw = rng.randint(1, min(4, H + 2 * pad)), rng.randint(1, min(4, W + 2 * pad))
        stride = rng.randint(1, 3)
        if kind == "holes":
            kh, kw, stride = min(kh, 2), min(kw, 2), rng.randint(2, 5)
        if kind == "batch":
            N, M = rng.randint(2, 4), rng.randint(2, 4)
    big = kind in ("full", "wide")
    top, side = (9, 3) if big else (99, 20)
    row = lambda n, lo, hi: " ".join(str(rng.randint(lo, hi)) for _ in range(n))
    places = N * ((H + 2 * pad - kh) // stride + 1) * ((W + 2 * pad - kw) // stride + 1)
    q = 2 if big else rng.randint(1, 3)
    out += ["%d %d %d %d %d %d %d %d %d %d" % (N, C, H, W, M, kh, kw, stride, pad, q),
            row(N * C * H * W, 0 if big else -9, top), row(M * C * kh * kw, -side, side), row(M, -9, 9), row(q, 0, places - 1)]
print("\n".join(out))
