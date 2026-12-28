import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(ticket):
    seed, sort, n, m = ticket
    r = random.Random(seed * 10 + sort)
    if sort in (1, 4):
        mid = [r.uniform(0.4, 0.6) for _ in range(3)]
        far = 0.22 if sort == 1 else 0.16
        used = 3 if sort == 1 else 2

        def rule(u):
            return sum((u[j] - mid[j]) ** 2 for j in range(used)) < far
    else:
        waves = []
        for j in range(3):
            w = [r.uniform(-3, 3) for _ in range(3)]
            w[j] = r.choice([-1, 1]) * r.uniform(7, 10)
            waves.append((w, r.uniform(0, 6.28)))

        def rule(u):
            return sum(math.sin(w[0] * u[0] + w[1] * u[1] + w[2] * u[2] + p) for w, p in waves) > 0
    power = [r.uniform(2, 2.6) if sort == 3 else 1 for _ in range(3)]
    stuck = r.randint(0, 999)
    rows, truth = [" ".join(map(str, ticket))], []
    for i in range(n + m):
        u = [r.random() for _ in range(3)]
        y = 1 if rule(u) else 0
        shown = [int(1000 * a ** p) for a, p in zip(u, power)]
        if sort == 4:
            shown[2] = stuck
        if sort == 5:
            shown = [a // 20 * 20 for a in shown]
        if i < n:
            shown.append(1 - y if r.random() < 0.15 else y)
        else:
            truth.append(y)
        rows.append(" ".join(map(str, shown)))
    return rows, truth


seed, t, bar, sort, n, m = A
print(t, bar)
for i in range(t):
    print("\n".join(make_case([seed * 100 + i, sort, n, m])[0]))
