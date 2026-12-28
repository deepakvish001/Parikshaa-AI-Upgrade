import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        C, H, W, a, b = 1, 125, 200, 90, 277
    elif kind == "deep":
        C, H, W, a, b = 5, 83, 60, 7, 13
    else:
        C, H, W = rng.randint(1, 3), rng.randint(1, size), rng.randint(1, size)
        a, b = rng.randint(1, size), rng.randint(1, size)
        if kind == "whole":
            a = b = 1
        if kind == "even":
            a, b = rng.randint(1, 3), rng.randint(1, 3)
            H, W = a * rng.randint(1, 3), b * rng.randint(1, 3)
        if kind == "up":
            a, b = H + rng.randint(0, 5), W + rng.randint(0, 5)
        if kind == "near":
            a, b = max(1, H - 1), max(1, W - 2)
    top = 999 if size > 9 else 50
    out.append("%d %d %d %d %d" % (C, H, W, a, b))
    out += [" ".join(str(rng.randint(-top // 3, top)) for _ in range(W)) for _ in range(C * H)]
    out += [" ".join(str(rng.randint(-top, top)) for _ in range(b)) for _ in range(C * a)]
print("\n".join(out))
