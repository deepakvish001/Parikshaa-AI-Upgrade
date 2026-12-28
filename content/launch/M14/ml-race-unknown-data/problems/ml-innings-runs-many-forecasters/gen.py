import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, n, q, m):
    r = random.Random(seed)
    parts = [[r.gauss(0, 18) for _ in range(3)] for _ in range(n + q)]
    truth = [160 + sum(p) + r.gauss(0, 2) for p in parts]
    views = [(1, 1, 0), (0, 1, 1), (1, 0, 1)]
    first = r.sample(views, 3)
    cols = []
    for j in range(m):
        see = first[j] if j < 3 else first[0]
        blur = r.uniform(3, 5) if kind == 0 else r.uniform(5, 9)
        cols.append([160 + sum(a * b for a, b in zip(see, p)) + r.gauss(0, blur) for p in parts])
    lift = r.choice([-1, 1]) * r.uniform(30, 60)
    cols[1] = [x + lift for x in cols[1]]
    pull = r.choice([0.3, 0.4, 2.0, 2.5])
    cols[2] = [160 + pull * (x - 160) for x in cols[2]]
    cols[3] = [x + r.gauss(0, 1.5) for x in cols[0]]
    if kind >= 2:
        near, far = r.uniform(2, 4), r.uniform(30, 45)
        cols[4] = [y + r.gauss(0, near if i < n else far) for i, y in enumerate(truth)]
    order = list(range(m))
    r.shuffle(order)
    rows = [" ".join("%.1f" % cols[j][i] for j in order) + (" %d" % round(truth[i]) if i < n else "") for i in range(n + q)]
    return rows, [round(y) for y in truth[n:]]


seed, t, n, q, m, kind = A
print(t)
for i in range(t):
    s = 1 + (i % 2) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), s, n, q, m)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
