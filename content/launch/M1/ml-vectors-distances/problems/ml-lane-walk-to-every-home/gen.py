import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    rows = n if kind in ("full", "cancel") else rng.randint(1, n)
    cols = d if kind in ("full", "cancel") else rng.randint(1, d)
    if kind == "square":
        cols = rows
    top = 100000 if kind in ("full", "wide") else 50

    def value():
        return rng.randint(-top, top) / 10

    shop = [value() for _ in range(cols)]
    out += ["%d %d" % (rows, cols), " ".join("%.1f" % x for x in shop)]
    for _ in range(rows):
        home = [value() for _ in range(cols)]
        if kind == "near":
            home = [s if rng.random() < 0.6 else h for s, h in zip(shop, home)]
        if kind == "cancel":
            step = rng.randint(1, 9000) / 10
            home = [s + (step if j % 2 == 0 else -step) for j, s in enumerate(shop)]
        out.append(" ".join("%.1f" % x for x in home))
print("\n".join(out))
