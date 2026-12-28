import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, n, q, d, g):
    r = random.Random(seed)
    gap = 5.0 if kind == 0 else 3.6
    way = [r.gauss(0, 1) for _ in range(d)]
    norm = math.sqrt(sum(x * x for x in way))
    way = [x / norm for x in way]
    lean = [[(1.0 if i == j else (r.uniform(-0.8, 0.8) if j < i else 0.0)) for j in range(d)] for i in range(d)]
    burst = 0.0 if kind < 2 else 0.05
    meters = [([r.uniform(-400, 400) for _ in range(d)], [math.exp(r.uniform(math.log(4), math.log(200))) for _ in range(d)]) for _ in range(g + 1)]

    def coach(c, s):
        z = [r.gauss(0, 1) + (gap / 2 if c else -gap / 2) * way[j] for j in range(d)]
        x = [sum(lean[i][j] * z[j] for j in range(i + 1)) for i in range(d)]
        zero, size = meters[s]
        out = []
        for i in range(d):
            v = zero[i] + size[i] * x[i]
            if r.random() < burst:
                v = r.choice([-1, 1]) * r.uniform(3000, 9999)
            out.append(int(round(v)))
        return out

    rows, hidden = [], []
    for i in range(n):
        c = i % 2
        rows.append([0] + coach(c, 0) + [c])
    r.shuffle(rows)
    new = []
    for i in range(q):
        s, c = i % g + 1, (i // g) % 2
        new.append(([s] + coach(c, s), c))
    r.shuffle(new)
    rows += [x for x, c in new]
    return [" ".join(map(str, x)) for x in rows], [c for x, c in new]


seed, t, n, q, d, g, kind = A
print(t)
for i in range(t):
    s = 1 + (i % 2) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), s, n, q, d, g)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
