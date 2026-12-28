import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "shifted", "even")
    rows = n if big else rng.randint(1, n)
    cols = m if big else rng.randint(1, m)
    opts = k if big else rng.randint(1, k)
    points = []
    for j in range(cols):
        if kind == "full":
            top = int(1000000 / (1 + j % 25) ** 1.5)
            row = [rng.randint(-top, top) for _ in range(opts)]
        elif kind in ("shifted", "shift"):
            mid = rng.randint(-900000, 900000) if big else rng.randint(-9, 9)
            top = rng.choice([10, 1000, 100000]) if big else rng.randint(0, 3)
            row = [mid + rng.randint(-top, top) for _ in range(opts)]
        elif kind == "even":
            row = [rng.choice([-1, 1]) for _ in range(opts)]
        else:
            top = rng.randint(0, 5)
            row = [rng.randint(-top, top) for _ in range(opts)]
        points.append(row)
    rng.shuffle(points)
    middle = -sum((min(r) + max(r)) // 2 for r in points)
    start = middle if big else middle + rng.randint(-4, 4)
    if kind == "sure":
        start = rng.choice([-sum(min(r) for r in points), -sum(max(r) for r in points) - 1, -sum(max(r) for r in points)])
    out.append("%d %d %d %d" % (rows, cols, opts, start))
    out += [" ".join(map(str, r)) for r in points]
    out += [" ".join(str(rng.randrange(opts)) for _ in range(cols)) for _ in range(rows)]
print("\n".join(out))
