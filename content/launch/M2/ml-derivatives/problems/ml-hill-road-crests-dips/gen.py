import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(3, n)
    top = 100000 if kind in ("full", "big") else rng.choice([1, 2, 5, 40])
    d = "%.1f" % rng.choice([0.5, 1, 2, 4, 8])
    if kind in ("full", "walk", "flat"):
        steps = [-2, -1, 0, 1, 2] if kind == "walk" else [-1, 0, 0, 0, 0, 1] if kind == "flat" else [-40, -7, -1, 0, 0, 3, 9, 38]
        x = rng.randint(20000, 80000)
        h = []
        for _ in range(m):
            h.append(x)
            x = min(100000, max(0, x + rng.choice(steps)))
    elif kind == "line":
        a = rng.randint(0, 3)
        h = [5000 + a * i for i in range(m)]
        if rng.random() < 0.7:
            h[rng.randrange(m)] += rng.choice([-1, 1])
    else:
        h = [rng.randint(0, top) for _ in range(m)]
    out += ["%d %s" % (m, d), " ".join(map(str, h))]
print("\n".join(out))
