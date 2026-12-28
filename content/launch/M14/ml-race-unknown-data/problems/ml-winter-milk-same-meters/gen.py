import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(ticket):
    seed, sort, k, d, n, m = ticket
    r = random.Random(seed * 10 + sort)
    old = [0.5 ** c for c in range(k)]
    old = [max(0.07, v / sum(old)) for v in old]
    new = old[::-1]
    if sort == 1:
        new = [v * r.uniform(0.8, 1.2) for v in new]
    if sort == 3:
        new[1] = 0
    # the best spread out of forty sets of centres, all with the same mean gap
    best = -1
    dead = r.randrange(d) if sort == 4 else -1
    for _ in range(40):
        near = [[r.gauss(0, 1) for _ in range(d)] for _ in range(k)]
        gaps = [math.sqrt(sum((near[p][a] - near[q][a]) ** 2 for a in range(d) if a != dead)) for p in range(k) for q in range(p)]
        size = 2.4 * len(gaps) / sum(gaps)
        if min(gaps) * size > best:
            best = min(gaps) * size
            mid = [[v * size for v in row] for row in near]
    mix = [[[r.uniform(0.7, 1.3) if a == b else r.uniform(-0.5, 0.5) for a in range(d)] for b in range(d)] for _ in range(k)]
    names = list(range(1, k + 1))
    r.shuffle(names)
    scale = [10 ** r.uniform(-1, 2) for _ in range(d)]
    shift = [r.uniform(5, 50) * s for s in scale]
    if sort == 4:
        scale[dead] = 0
    rows, truth = [" ".join(map(str, ticket))], []
    for i in range(n + m):
        c = i % k if i < 8 * k else r.choices(range(k), weights=old if i < n else new)[0]
        z = [r.gauss(0, 1) for _ in range(d)]
        x = [mid[c][a] + sum(mix[c][a][b] * z[b] for b in range(d)) for a in range(d)]
        text = " ".join("%.3f" % (shift[a] + scale[a] * x[a]) for a in range(d))
        if i < n:
            rows.append(text + " %d" % names[c])
        else:
            rows.append(text)
            truth.append(names[c])
    return rows, truth


seed, t, right, miss, sort, k, d, n, m = A
print(t, right, miss)
for i in range(t):
    print("\n".join(make_case([seed * 100 + i, sort, k, d, n, m])[0]))
