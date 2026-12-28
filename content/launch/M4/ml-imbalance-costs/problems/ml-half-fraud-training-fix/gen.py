import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def shares(k, zeros, power=1):
    while True:
        pull = [0.0 if rng.random() < zeros else rng.random() ** power + 0.001 for _ in range(k)]
        if sum(pull) > 0:
            break
    v = [int(10000 * p / sum(pull)) for p in pull]
    v[v.index(max(v))] += 10000 - sum(v)
    return v


def show(v):
    return " ".join("%.4f" % (x / 10000) for x in v)


for _ in range(t):
    k = 8 if kind == "full" else rng.randint(2, 6)
    m = n if kind == "full" else rng.randint(1, n)
    zeros = 0.4 if kind == "zeros" else 0.0
    old, new = shares(k, zeros), shares(k, zeros, 6 if kind == "rare" else 1)
    out += ["%d %d" % (m, k), show(old), show(new)]
    for _ in range(m):
        if kind == "sure":
            row = [0] * k
            row[rng.randrange(k)] = 10000
        else:
            row = shares(k, 0.5 if kind == "zeros" else 0.0, 3)
        out.append(show(row))
print("\n".join(out))
