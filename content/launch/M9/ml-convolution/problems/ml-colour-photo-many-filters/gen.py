import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    top = 255
    if kind == "full":
        N, C, H, W, O, kh, kw, s, p = 4, 32, 40, 40, 12, 7, 7, 1, 3
        top = 9
    elif kind == "deep":
        N, C, H, W, O, kh, kw, s, p = 2, 64, 36, 44, 16, 3, 5, 1, 1
        top = 9
    elif kind == "pile":
        N, C, H, W, O, kh, kw, s, p = 64, 3, 30, 34, 5, 7, 6, 2, 2
    else:
        N, C, O = rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 4)
        kh, kw = rng.randint(1, 3), rng.randint(1, 3)
        H, W = rng.randint(1, 6), rng.randint(1, 6)
        s, p = rng.randint(1, 3), rng.randint(0, 2)
        if kind == "same":
            O = C = rng.randint(2, 4)
        if kind == "grey":
            C = 1
        H, W = max(H, kh - 2 * p), max(W, kw - 2 * p)
    out.append(" ".join(map(str, (N, C, H, W, O, kh, kw, s, p))))
    for _ in range(N * C * H):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(W)))
    for _ in range(O * C * kh):
        out.append(" ".join("%.1f" % (rng.randint(-100, 100) / 10) for _ in range(kw)))
    out.append(" ".join("%.1f" % (rng.randint(-100, 100) / 10) for _ in range(O)))
print("\n".join(out))
