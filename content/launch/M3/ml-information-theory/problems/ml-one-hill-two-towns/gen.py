import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    n, q = (k, c) if big else (rng.randint(1, k), rng.randint(1, c))
    if kind in ("apart", "mirror"):
        n = max(2, n)
    towns = []
    for i in range(n):
        g = rng.randint(1, rng.choice([5, 1000, 1000000]))
        if kind == "far":
            towns.append((g, rng.uniform(-100, -40), rng.uniform(0.5, 2)))
        elif kind == "apart":
            towns.append((g, -80 + 160 * i / (n - 1) + rng.uniform(-3, 3), rng.uniform(1, 6)))
        else:
            towns.append((g, rng.uniform(-100, 100), rng.uniform(0.5, 50)))
    if kind == "mirror":
        g, x, r = rng.randint(1, 9), rng.randint(3, 60), rng.randint(1, 8)
        towns = [(g, -x, r), (g, x, r)]
    ready = []
    for i in range(q):
        if kind == "far":
            ready.append((rng.uniform(20, 100), rng.uniform(0.5, 3)))
        elif kind == "mirror":
            sign = rng.choice([-1, 1])
            ready.append((sign * x, r) if rng.random() < 0.7 else (0, min(50, x)))
        elif kind == "apart" and rng.random() < 0.6:
            g, x0, r0 = rng.choice(towns)
            ready.append((x0 + rng.uniform(-1, 1), min(50, max(0.5, r0 * rng.uniform(0.8, 1.3)))))
        else:
            ready.append((rng.uniform(-100, 100), rng.uniform(0.5, 50)))
    out.append("%d %d" % (n, q))
    out += ["%d %.3f %.3f" % x for x in towns]
    out += ["%.3f %.3f" % x for x in ready]
print("\n".join(out))
