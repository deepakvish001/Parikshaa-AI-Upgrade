import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def row(n, top):
    return " ".join("%.1f" % (rng.randint(-top, top) / 10) for _ in range(n))


out = [str(t)]
for _ in range(t):
    high, top = 9, 10
    if kind == "full":
        N, C, H, W, O, kh, kw, s, p = 2, 64, 33, 35, 32, 7, 7, 1, 3
    elif kind == "wide":
        N, C, H, W, O, kh, kw, s, p = 3, 24, 41, 47, 48, 5, 7, 2, 1
        high, top = 99, 3
    elif kind == "deep":
        N, C, H, W, O, kh, kw, s, p = 2, 128, 25, 23, 64, 3, 5, 1, 1
    else:
        N, C, O = rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 5)
        kh, kw = rng.randint(1, 4), rng.randint(1, 4)
        H, W = rng.randint(1, 6), rng.randint(1, 6)
        s, p = rng.randint(1, 3), rng.randint(0, 2)
        if kind == "bright":
            high, top = 255, 100
        if kind == "soft":
            high, top = 3, 7
        if kind == "single":
            C = 1
        if kind == "dot":
            kh = kw = 1
        H, W = max(H, kh - 2 * p), max(W, kw - 2 * p)
    out.append(" ".join(map(str, (N, C, H, W, O, kh, kw, s, p))))
    for _ in range(N * C * H):
        out.append(" ".join(str(rng.randint(0, high)) for _ in range(W)))
    for _ in range(C * kh):
        out.append(row(kw, top))
    for _ in range(O):
        out.append(row(C, 100 if kind == "bright" else 20))
    out.append(row(O, 30))
print("\n".join(out))
