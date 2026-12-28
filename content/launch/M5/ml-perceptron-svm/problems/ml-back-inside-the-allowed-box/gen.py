import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fullscale")
    m = n if full else rng.randint(1, n)
    top = 100 if full or kind == "wide" else rng.choice([3, 10])
    rows = []
    for _ in range(m):
        C = round(rng.uniform(0, top), 2)
        v = round(rng.uniform(-top / 2, top * 1.2), 2)
        c = round(rng.choice([0.1, 1, 10]) * rng.uniform(1, 1) if kind == "steep" else rng.uniform(0.1, 10), 2)
        y = rng.choice([1, -1])
        if kind == "even":
            C, v, c = rng.randint(0, 3), rng.randint(-2, 5), rng.choice([0.5, 1, 2])
        if kind == "greedy":
            v = round(C + rng.uniform(0, top), 2)
        if kind == "lopsided":
            y = 1 if rng.random() < 0.85 else -1
        if kind == "oneside":
            y = 1
        if kind == "low":
            v = -abs(v)
        v = min(100, max(-100, v))
        rows.append((v, c, C, y))
    if kind == "oneside" and rng.random() < 0.5:
        rows = [(v, c, C, -1) for v, c, C, y in rows]
    give = sum(min(C, max(0, v)) for v, c, C, y in rows if y > 0)
    take = sum(min(C, max(0, v)) for v, c, C, y in rows if y < 0)
    most = 2 * min(sum(r[2] for r in rows if r[3] > 0), sum(r[2] for r in rows if r[3] < 0))
    near = min(most, give + take)
    if kind in ("scale", "fullscale", "steep"):
        B = round(near * rng.uniform(0.2, 0.8), 2)
    elif kind == "noscale" or kind == "full":
        B = round(most + 1, 2)
    elif kind == "nothing":
        B = 0
    else:
        B = round(rng.choice([near * rng.uniform(0, 1), near, most + 5]), 2)
    out.append("%d %s" % (m, min(4000000, B)))
    out += ["%s %s %s %d" % r for r in rows]
print("\n".join(out))
