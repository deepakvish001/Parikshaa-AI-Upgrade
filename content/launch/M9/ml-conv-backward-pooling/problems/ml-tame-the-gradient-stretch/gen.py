import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
SHAPES = {"pixels": (8, 8, 5, 5, 64, 72), "channels": (32, 30, 3, 3, 18, 17), "long": (1, 1, 16, 9, 511, 512),
          "uneven": (3, 20, 7, 4, 50, 99), "mid": (4, 4, 3, 5, 22, 28)}
out = [str(t)]
for _ in range(t):
    if kind in SHAPES:
        O, C, kh, kw, n, m = SHAPES[kind]
        top = 1.5
        bound = {"pixels": 9.0, "channels": 11.5, "long": 14.0, "uneven": 15.0, "mid": 7.5}[kind]
    else:
        O, C = rng.randint(1, 3), rng.randint(1, 3)
        while True:
            n, m = rng.randint(1, size), rng.randint(1, size)
            if n * m * max(O, C) <= 18:
                break
        kh, kw = rng.randint(1, min(3, n)), rng.randint(1, min(3, m))
        if kind == "whole":
            kh, kw = n, m
        top = 3.0
        grow = (kh * kw * max(O, C)) ** 0.5
        bound = max(0.1, round(rng.uniform(0.3, 2.0) * grow, 2))
        if kind == "loose":
            bound = 100.0
        if kind == "tight":
            bound = round(rng.uniform(0.1, 0.5), 2)
    out.append("%d %d %d %d %d %d %.2f" % (O, C, kh, kw, n, m, bound))
    for o in range(O):
        for c in range(C):
            for _ in range(kh):
                row = [rng.uniform(-top, top) for _ in range(kw)]
                if kind == "tie":
                    row = [float(rng.randint(-1, 1)) if o == c else 0.0 for _ in range(kw)]
                out.append(" ".join("%.2f" % v for v in row))
print("\n".join(out))
