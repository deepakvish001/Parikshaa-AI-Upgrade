import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else 3 if kind == "three" else rng.randint(3, n)
    h = rng.randint(1, 1000) / 100
    if kind == "whole":
        h = rng.choice([0.5, 1, 2])
    if kind == "short":
        h = rng.randint(1, 9) / 100
    if kind == "bowl":
        p, q, r = rng.randint(-3, 3), rng.randint(-9, 9), rng.randint(-50, 50)
        h = rng.choice([0.5, 1, 2])
        y = [max(-1000, min(1000, p * i * i + q * i + r)) for i in range(m)]
    elif kind == "ride":
        y, now, v = [], rng.randint(-5000, 5000), 0
        for i in range(m):
            v = max(-300, min(300, v + rng.randint(-40, 40)))
            now += v
            if abs(now) > 90000:
                v = -v
                now += 2 * v
            y.append(now / 100)
    elif kind == "whole":
        y = [rng.randint(-9, 9) for _ in range(m)]
    else:
        y = [rng.randint(-100000, 100000) / 100 for _ in range(m)]
    out += ["%d %.2f" % (m, h), " ".join("%.2f" % v for v in y)]
print("\n".join(out))
