import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, d, m, kind = A
out = [str(t)]


def row(size, r):
    return [round(rng.uniform(-r, r), 3) for _ in range(size)]


for _ in range(t):
    if kind == "full":
        nn, kk, dd, mm = n, k, d, m
    else:
        nn, kk, dd, mm = rng.randint(1, n), rng.randint(1, k), rng.randint(1, d), rng.randint(2, m)
    first, second = [], []
    for i in range(nn):
        a = row(kk, rng.choice([0.5, 2, 5]))
        b = row(kk, rng.choice([0.5, 2, 5]))
        way = rng.randint(0, 7) if kind == "odd" else 7
        if way == 0:
            b = a[:]
        elif way == 1:
            b = [-x for x in a]
        elif way == 2:
            b = [round(-2 * x, 3) for x in a]
        elif way == 3:
            b = [0.0] * kk
        elif way == 4:
            b = [round(1.5 * x + rng.uniform(-0.05, 0.05), 3) for x in a]
        elif way == 5:
            b = [round(-x + rng.uniform(-0.1, 0.1), 3) for x in a]
        if rng.random() < 0.5:
            a, b = b, a
        first.append(a)
        second.append(b)
    r = 10 if kind == "steep" else 1.0
    rows = first + second + [row(dd, r) for _ in range(kk)] + [row(dd, 1)]
    out.append("%d %d %d %d" % (nn, kk, dd, mm))
    out += [" ".join("%.3f" % x for x in v) for v in rows]
print("\n".join(out))
