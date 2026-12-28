import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        c, h, w, r, stride, oh, ow, s = 8, 30, 40, 60, 16, 7, 7, int(A[3])
    elif kind == "wide":
        c, h, w, r, stride, oh, ow, s = 2, 64, 64, 80, 32, 8, 3, int(A[3])
    else:
        c, h, w, r = rng.randint(1, 2), rng.randint(1, 6), rng.randint(1, 7), rng.randint(1, 3)
        stride = rng.choice([1, 2, 4, 8, 10])
        oh, ow, s = rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 3)
    if kind == "thin":
        h = 1
    out.append("%d %d %d %d %d %d %d %d" % (c, h, w, r, stride, oh, ow, s))
    for _ in range(c * h):
        out.append(" ".join("%.1f" % rng.uniform(-9, 9) for _ in range(w)))
    for _ in range(r):
        def side(size):
            top = size * stride
            if kind == "whole":
                a = rng.randint(0, size - 1)
                return a * stride, rng.randint(a + 1, size) * stride
            if kind == "tiny":
                a = rng.randint(0, top * 10 - 1)
                return a / 10, min(a + rng.randint(1, 6), top * 10) / 10
            a = rng.randint(0, top * 10 - 1)
            return a / 10, rng.randint(a + 1, top * 10) / 10
        (x1, x2), (y1, y2) = side(w), side(h)
        out.append("%g %g %g %g" % (x1, y1, x2, y2))
print("\n".join(out))
