import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "climb") else rng.randint(1, n)
    M = m if kind in ("full", "climb") else rng.randint(1, m)
    d, e = rng.randint(1, 2), rng.randint(1, 2)
    if kind == "full":
        d, e = 2, 1
    if kind == "climb":
        d, e = 1, 1
    sizes = []
    left = N
    while left:
        c = min(left, 1000 if kind == "full" else rng.randint(100, 400) if kind == "climb" else rng.randint(1, 4))
        sizes.append(c)
        left -= c
        if rng.random() < (0.8 if kind == "gaps" else 0.2):
            sizes += [0] * rng.randint(1, 3)
    if kind == "gaps":
        sizes = [0] * rng.randint(0, 3) + sizes
    if kind != "climb":
        rng.shuffle(sizes)
    top = 100 if kind in ("huge", "full", "low", "climb") else 2
    out.append("%d %d %d %d" % (M, d, e, len(sizes)))
    for _ in range(M):
        out.append(" ".join("%g" % (round(rng.uniform(top / 2, top), 1) if kind in ("low", "climb") else round(rng.uniform(-top, top), 1 if n > 100 else 2)) for _ in range(d)))
    depth = done = 0
    for c in sizes:
        depth += 1
        j = 0 if rng.random() < 0.4 else rng.randint(0, depth - 1)
        depth -= j
        out.append("%d %d" % (c, j))
        for _ in range(c):
            done += 1
            if kind == "low":
                key = [round(rng.uniform(-top, -top / 2), 2) for _ in range(d)]
            elif kind == "climb":
                key = [round(200 * done / N - 100, 2)]
            else:
                key = [round(rng.uniform(-top, top), 1 if n > 100 else 2) for _ in range(d)]
            out.append(" ".join("%g" % x for x in key + [round(rng.uniform(-100, 100), 1) for _ in range(e)]))
print("\n".join(out))
