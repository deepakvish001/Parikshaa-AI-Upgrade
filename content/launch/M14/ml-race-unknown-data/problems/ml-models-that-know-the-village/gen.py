import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(ticket):
    seed, sort, g, k, n, m = ticket
    r = random.Random(seed * 10 + sort)
    # 0: careful, 1: remembers the villages it has seen, 2: weak everywhere
    sorts = [0] * 3 + [2] * (k // 8) + [1] * (k - 3 - k // 8)
    r.shuffle(sorts)
    lean = [0 if sort == 1 else r.choice([-1, 1]) * r.uniform(3, 6) for _ in range(k)]
    wide = [[r.uniform(3, 4.5), r.uniform(1, 1.6), r.uniform(9, 12)][s] for s in sorts]
    load = [r.uniform(6, 9) if s == 1 else 0 for s in sorts]
    side = [1 if v % 2 else -1 for v in range(g)]
    r.shuffle(side)
    seen = []
    for j in range(k):
        out = set()
        for way in (-1, 1):
            out |= set(r.sample([v for v in range(g) if side[v] == way], max(3, g // 8)))
        seen.append([0 if v in out else 1 for v in range(g)])
    if sort == 4:
        seen[sorts.index(1)] = [1] * g
    fresh = max(8, m // 10)
    side += [1 if v % 2 else -1 for v in range(fresh)]
    pull = [w * r.uniform(0.7, 1.3) for w in side]
    crowd = [8 if sort == 3 and v < 2 else 1 for v in range(g)]
    home = list(range(g)) + r.choices(range(g), weights=crowd, k=n - g) + [g + v % fresh for v in range(m)]
    level = [r.gauss(45, 8) for _ in range(g + fresh)]
    own = [[r.gauss(0, 0.8) for _ in range(g + fresh)] for _ in range(k)]
    rows, truth = [" ".join(map(str, ticket))], []
    rows += [" ".join(map(str, row)) for row in seen]
    for i, v in enumerate(home):
        y = level[v] + r.gauss(0, 7)
        said = []
        for j in range(k):
            e = lean[j] + own[j][v] + r.gauss(0, wide[j])
            if v >= g or not seen[j][v]:
                e += load[j] * pull[v]
            said.append("%.1f" % (y + e))
        if i < n:
            rows.append("%d %.1f " % (v + 1, y) + " ".join(said))
        else:
            truth.append(y)
            rows.append("%d " % (v + 1) + " ".join(said))
    return rows, truth


seed, t, sort, g, k, n, m = A
print(t)
for i in range(t):
    print("\n".join(make_case([seed * 100 + i, sort, g, k, n, m])[0]))
