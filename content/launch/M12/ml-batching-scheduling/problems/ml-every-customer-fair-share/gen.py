import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "crowd", "heavy")
    k = n if big else rng.randint(1, n)
    m = rng.randint(1, 5)
    u, v = rng.randint(1, 3), rng.randint(1, 4)
    top = rng.choice([1, 3, 9])
    late = rng.choice([0, 2 * k, 8 * k, 30 * k])
    if kind == "same":
        u = v = top = 1
    if kind == "full":
        m, u, v, top, late = max(1, n // 20), 1, 4, 10000, k * 20000
    if kind == "crowd":
        m, u, v, top, late = n, 100, 100, 10000, 10
    if kind == "heavy":
        m, u, v, top, late = 3, 1, 3, 100, 100 * k
    rows = []
    for a in sorted(rng.randint(0, late) for _ in range(k)):
        c = rng.randint(0, m - 1)
        if kind in ("heavy", "greedy") and rng.random() < 0.7:
            c = 0
        rows.append([c, a, rng.randint(1, top), rng.randint(1, top)])
    if kind == "crowd":
        for c, r in enumerate(rows):
            r[0] = (c * 7919) % m
    if kind == "burst":
        spots = sorted(rng.randint(0, 40) for _ in range(3))
        for r, a in zip(rows, sorted(rng.choice(spots) for _ in rows)):
            r[1] = a
    out.append("%d %d %d %d" % (k, m, u, v))
    out += ["%d %d %d %d" % tuple(r) for r in rows]
print("\n".join(out))
