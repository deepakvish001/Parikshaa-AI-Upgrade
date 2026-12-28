import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    y = [rng.randint(-3000, 3000) for _ in range(m)]
    d = [rng.randint(1, 10000 if kind == "full" else 600) for _ in range(m)]
    e = []
    for v in d:
        if kind == "edge":
            e.append(rng.choice([-1, 1]) * (v + rng.choice([-1, 0, 1])))
        elif kind == "far":
            e.append(rng.choice([-1, 1]) * rng.randint(v, 60000))
        elif kind == "near":
            e.append(rng.randint(-v, v))
        else:
            e.append(rng.randint(-3 * v, 3 * v))
    g = [max(-100000, min(100000, a + b)) for a, b in zip(y, e)]
    out.append(str(m))
    out += [" ".join("%g" % (x / 100) for x in row) for row in (g, y, d)]
print("\n".join(out))
