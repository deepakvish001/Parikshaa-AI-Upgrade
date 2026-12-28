import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "long") else rng.randint(2, n)
    big = rng.randint(1, 12 if kind in ("full", "wide") else 4)
    small = rng.randint(1, big)
    keep = rng.choice([0, 0.25, 0.5, 0.8, 0.9])
    if kind == "full":
        keep, big, small = 0.995, 12, 5
    if kind == "long":
        keep = 0.999
    jump = {"plain": 0.0, "snakes": 0.6}.get(kind, 0.25)
    to = []
    for i in range(m):
        q = i
        if rng.random() < jump:
            q = rng.randrange(0, i + 1) if kind in ("snakes", "long") else rng.randrange(m)
        to.append(q)
    to[m - 1] = m - 1
    coins = [rng.randint(-100, 100) if kind != "long" else rng.randint(-20, 100) for _ in range(m)]
    bold = [rng.choice([0, 1, round(rng.random(), 2)]) for _ in range(m)]
    out += ["%d %d %d %.3f" % (m, small, big, keep), " ".join(map(str, to)), " ".join(map(str, coins)), " ".join("%.2f" % v for v in bold)]
print("\n".join(out))
