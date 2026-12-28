import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(ticket):
    seed, sort, d, n, m, a, b = ticket
    r = random.Random(seed * 10 + sort)
    # what a bad row does to a column: moves it one way, pushes it to either end, or nothing
    ways = (["move", "move", "ends"] + (["ends"] if sort > 1 else []) + ["none"] * d)[:d]
    r.shuffle(ways)
    push = [r.choice([-1, 1]) * r.uniform(0.9, 1.3) for _ in range(d)]
    centre = [r.uniform(3, 7) for _ in range(d)]
    width = [r.uniform(1.2, 2.4) for _ in range(d)]
    turned = [r.random() < 0.3 for _ in range(d)]
    wild = 0.06 if sort == 3 else 0.02
    same = ways.index("none") if sort == 4 else -1
    old, later = [1] * a + [0] * (n - a), [1] * b + [0] * (m - b)
    r.shuffle(old)
    r.shuffle(later)
    rows = [" ".join(map(str, ticket))]
    for i, y in enumerate(old + later):
        common = r.gauss(0, 0.4)
        shown = []
        for j in range(d):
            z = r.gauss(0, 0.9) + common
            if y and ways[j] == "move":
                z += push[j]
            if y and ways[j] == "ends":
                z = r.choice([-1, 1]) * r.uniform(1.4, 2.6)
            v = math.exp(centre[j] + width[j] * z)
            if r.random() < wild:
                v *= 10 ** r.uniform(2, 4)
            if turned[j]:
                v = 50 - v
            if j == same:
                v = 7
            shown.append("%.2f" % v if abs(v) < 100 else "%.0f" % v)
        if i < n:
            shown.append(str(y))
        rows.append(" ".join(shown))
    return rows, later


seed, t, sort, d, n, m, a, b = A
print(t)
for i in range(t):
    print("\n".join(make_case([seed * 100 + i, sort, d, n, m, a, b])[0]))
