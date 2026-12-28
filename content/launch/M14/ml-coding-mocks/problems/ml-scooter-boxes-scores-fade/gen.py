import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "row") else rng.randint(1, n)
    mode = rng.choice(["cut", "smooth"])
    value = rng.choice([0.1, 0.25, 0.3333, 0.5, 0.7]) if mode == "cut" else rng.choice([0.1, 0.3, 0.5, 1, 2])
    floor = 0.001 if kind == "full" else rng.choice([0.001, 0.01, 0.05, 0.2, 0.4])
    keep = m if kind in ("full", "row") else rng.randint(max(1, m // 2), m)
    out.append("%d %s %g %g %d" % (m, mode, value, floor, keep))
    twins = [(rng.randint(0, 5), rng.randint(0, 5)) for _ in range(3)]
    for j in range(m):
        if kind == "row":
            x, y, w, h = 4 * j, 0, 10, 10
        elif kind == "twin":
            x, y = rng.choice(twins)
            w, h = 5, 5
        elif kind == "full":
            x, y, w, h = rng.randint(0, 900), rng.randint(0, 900), rng.randint(40, 100), rng.randint(40, 100)
        elif kind == "far":
            x, y, w, h = 30 * j, 30 * j, rng.randint(1, 20), rng.randint(1, 20)
        else:
            x, y, w, h = rng.randint(0, 8), rng.randint(0, 8), rng.randint(2, 9), rng.randint(2, 9)
        s = rng.choice([0.5, 0.8]) if kind in ("twin", "row") else rng.randint(3000 if kind == "full" else 0, 10000) / 10000
        out.append("%d %d %d %d %.4f" % (x, y, x + w, y + h, s))
print("\n".join(out))
