import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fullknot")
    r, c = (m, q) if full else (rng.randint(1, m), rng.randint(1, q))
    if kind == "whole":
        a = [rng.randint(-3, 3) for _ in range(r)]
        b = [rng.randint(-4, 4) for _ in range(r)]
        x = [rng.randint(-4, 4) for _ in range(c)]
    elif kind == "full":
        a = [rng.randint(-100000, 100000) / 100 for _ in range(r)]
        b = [-v * v / 20 for v in a]
        x = [rng.randint(-10000, 10000) / 100 for _ in range(c)]
    else:
        x = [rng.randint(-60, 60) / 10 for _ in range(c)]
        knot, height = x[0], rng.randint(-300, 300) / 10
        a, b = [], []
        for _ in range(r):
            s = rng.randint(-50, 50) / 10
            if kind == "floor" and rng.random() < 0.4:
                s = 0
            if kind == "up":
                s = abs(s) + 0.1
            down = 0 if rng.random() < 0.6 else rng.randint(1, 400) / 100
            a.append(s)
            b.append(height - s * knot - down)
        if kind == "fullknot":
            x = [knot if rng.random() < 0.3 else v for v in x]
    out += ["%d %d" % (r, c)] + [" ".join("%.2f" % (v + 0.0) for v in row) for row in (a, b, x)]
print("\n".join(out))
