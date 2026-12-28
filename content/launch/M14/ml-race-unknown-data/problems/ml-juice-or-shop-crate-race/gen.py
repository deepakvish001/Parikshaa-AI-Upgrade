import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    mu = [r.uniform(-2.5, 8.5) for _ in range(d)]
    sd = [r.uniform(0.5, 0.9) for _ in range(d)]
    a, b = r.sample(range(d), 2)
    sign = r.choice([-1, 1])
    middle = r.uniform(-0.35, 0.35)
    half = 0.45 if kind == 4 else 0.7
    flip = 0.0 if kind == 1 else 0.04
    wide = math.hypot(sd[a], sd[b])
    rows, labels = [], []
    for _ in range(n + m):
        g = [r.gauss(0, 1) for _ in range(d)]
        if kind == 3 and d > 2:
            c = [j for j in range(d) if j not in (a, b)][0]
            g[c] = 0.9 * g[a] + 0.436 * g[c]
        s = (sd[a] * g[a] + sign * sd[b] * g[b]) / wide
        y = 1 if abs(s - middle) < half else 0
        if r.random() < flip:
            y = 1 - y
        x = [math.exp(mu[j] + sd[j] * g[j]) for j in range(d)]
        if kind == 2 and d > 2:
            c = [j for j in range(d) if j not in (a, b)][-1]
            x[c] = 7.0
        rows.append(["%.5g" % v if v < 9999 else "%.0f" % v for v in x])
        labels.append(y)
    lines = [" ".join(rows[i] + [str(labels[i])]) for i in range(n)]
    lines += [" ".join(rows[i]) for i in range(n, n + m)]
    return lines, labels[n:]


seed, t, kind, n, d, m = A[:6]
print(t)
for _ in range(t):
    k = rng.choice([0, 2, 3, 4]) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), k, n, d, m)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
