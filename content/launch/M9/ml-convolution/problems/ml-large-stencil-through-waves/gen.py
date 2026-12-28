import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        C, H, W, M, kh, kw, pad = 3, 250, 241, 2, 120, 113, 119
    elif kind == "one":
        C, H, W, M, kh, kw, pad = 1, 300, 299, 3, 201, 299, 150
    elif kind == "flood":
        C, H, W, M, kh, kw, pad = 2, 256, 256, 4, 133, 135, 131
    elif kind == "over":
        C, H, W, M, kh, kw, pad = 1, 101, 97, 1, 300, 295, 150
    else:
        C, M = rng.randint(1, 3), rng.randint(1, 3)
        H, W = rng.randint(1, 8), rng.randint(1, 8)
        pad = rng.randint(0, 3)
        if kind == "nopad":
            pad = 0
        if kind == "small":
            H, W, pad = rng.randint(1, 3), rng.randint(1, 3), rng.randint(2, 5)
        kh, kw = rng.randint(1, H + 2 * pad), rng.randint(1, W + 2 * pad)
        if kind == "border":
            kh, kw, pad = rng.randint(1, H), rng.randint(1, W), rng.randint(3, 10)
    oh, ow = H + 2 * pad - kh + 1, W + 2 * pad - kw + 1
    big = kind in ("full", "one", "flood", "over")
    q = 1000 if big else rng.randint(3, 8)
    row = lambda n, v: " ".join(str(rng.randint(-v, v)) for _ in range(n))
    top, side = (9, 5) if big else (50, 20)
    out += ["%d %d %d %d %d %d %d %d" % (C, H, W, M, kh, kw, pad, q), row(C * H * W, top), row(M * C * kh * kw, side)]
    for k in range(q):
        r, s = rng.randrange(oh), rng.randrange(ow)
        if k == 0:
            r, s = 0, 0
        if k == 1:
            r, s = oh - 1, ow - 1
        out.append("%d %d %d" % (rng.randrange(M), r, s))
print("\n".join(out))
