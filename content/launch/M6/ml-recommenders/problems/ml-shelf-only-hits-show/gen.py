import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "wide")
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(1, m)
    c = min(a, k) if big else rng.randint(1, min(a, k))
    if kind == "equal":
        views = [rng.randint(1, 5)] * a
    elif kind == "few":
        views = [rng.choice([0, 0, 1, 2]) for _ in range(a)]
    elif kind == "half":
        views = [rng.randint(0, 3) for _ in range(a)]
        views[rng.randint(0, a - 1)] = max(1, sum(views))
    else:
        views = [int(99990 / (1 + i) ** 1.1) + rng.randint(0, 2) for i in range(a)]
        rng.shuffle(views)
    if sum(views) == 0:
        views[rng.randint(0, a - 1)] = 1
    order = sorted(range(a), key=lambda f: -views[f])
    front = order[:max(c, min(a, 3 * c))]
    rows, seen = [], []
    for _ in range(b):
        pool = front if rng.random() < 0.6 else range(a)
        row = rng.sample(pool, c)
        rows.append(row)
        z = rng.random()
        seen.append(rng.choice(row) if z < 0.4 else order[rng.randint(0, min(a, 4) - 1)] if z < 0.6 else rng.randint(0, a - 1))
    out.append("%d %d %d" % (a, b, c))
    out.append(" ".join(map(str, views)))
    out += [" ".join(map(str, r)) for r in rows]
    out.append(" ".join(map(str, seen)))
print("\n".join(out))
