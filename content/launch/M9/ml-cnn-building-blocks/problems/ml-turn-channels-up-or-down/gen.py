import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def row(n, top, places):
    return " ".join("%.*f" % (places, rng.randint(-top * 10 ** places, top * 10 ** places) / 10 ** places) for _ in range(n))


out = [str(t)]
for _ in range(t):
    top, places, high = 2, 2, 5
    if kind == "full":
        N, C, H, W, r, high = 4, 128, 9, 13, 16, 9
        top = 1
    elif kind == "pile":
        N, C, H, W, r, high = 60, 30, 5, 6, 8, 99
    else:
        N, C, H, W, r = rng.randint(1, 3), rng.randint(1, 5), rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 4)
        if kind == "one":
            N = H = 1
        if kind in ("huge", "steep"):
            top, places, high = 1000, 0, 255
        if kind == "steep":
            C, r = rng.randint(4, 40), rng.randint(3, 20)
    out.append(" ".join(map(str, (N, C, H, W, r))))
    low = -high if kind in ("mix", "huge") else 0
    for _ in range(N * C * H):
        out.append(" ".join(str(rng.randint(low, high)) for _ in range(W)))
    for _ in range(r):
        out.append(row(C, top, places))
    out.append(row(r, top, places))
    for _ in range(C):
        out.append(row(r, top, places))
    out.append(row(C, top, places))
print("\n".join(out))
