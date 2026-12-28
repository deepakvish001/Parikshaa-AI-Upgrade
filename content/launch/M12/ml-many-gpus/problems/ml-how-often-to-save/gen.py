import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]


def best_gap(fail, save):
    lo, hi = 0.0, 1.0
    for _ in range(60):
        y = (lo + hi) / 2
        if 1 - y > math.exp(-y - save / fail):
            lo = y
        else:
            hi = y
    return lo * fail


import math
out = []
while len(out) < q:
    fail = round(10 ** rng.uniform(0, 3), 2)
    if kind == "cheap":
        save = round(max(0.001, fail * 10 ** rng.uniform(-4, -2)), 4)
    elif kind == "dear":
        save = round(fail * rng.uniform(0.3, 2.9), 3)
    else:
        save = round(max(0.001, fail * 10 ** rng.uniform(-3, 0)), 3)
    restart = 0 if kind == "free" else round(rng.uniform(0, 2 * fail), 2)
    restart = min(restart, 1000)
    gap = best_gap(fail, save)
    times = rng.choice([1.42, 1.45, 2.46, 2.47, 3.48]) if kind == "middle" else 10 ** rng.uniform(-1, 2 if kind != "cheap" else 3)
    work = round(min(100000, max(0.01, gap * times)), 3)
    k = max(1, int(work / gap))
    cost = [n * math.expm1((work / n + save) / fail) for n in (k, k + 1)]
    if abs(cost[0] - cost[1]) < 1e-8 * cost[0]:
        continue
    out.append("%s %s %s %s" % (work, fail, save, restart))
print(q)
print("\n".join(out))
