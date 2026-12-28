import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "late")
    m = n if big else rng.randint(1, n)
    gaps = [rng.randint(1, 3 if big else 9) for _ in range(m - 1)]
    if kind == "wide":
        gaps = [rng.choice([1, 1000, rng.randint(1, 1000)]) for _ in range(m - 1)]
    slopes = sorted(rng.randint(-8, 8) for _ in range(m - 1))
    if kind == "straight":
        slopes = [slopes[0]] * (m - 1) if slopes else []
    rises = [s * g for s, g in zip(slopes, gaps)]
    if kind == "mix":
        rises = [r + rng.choice([0, 0, 0, 1, -1]) for r in rises]
    if kind == "noise":
        rises = [rng.randint(-6, 6) for _ in rises]
    if kind == "wide" and rises:
        rises[rng.randrange(len(rises))] += rng.choice([-1, 0, 1])
    x, y = [rng.randint(-50, 50)], [rng.randint(-50, 50)]
    if kind == "late":
        for k in (len(rises) - 40, len(rises) - 9):
            rises[k] += 1 if k == len(rises) - 40 else 5
    for g, r in zip(gaps, rises):
        x.append(x[-1] + g)
        y.append(y[-1] + r)
    out += [str(m), " ".join(map(str, x)), " ".join(map(str, y))]
print("\n".join(out))
