import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, K, kind = A[0], A[1], A[2], A[3], A[4]
unit = 10 if kind in ("coarse", "unused") else 1000


def row(weights):
    s = sum(weights)
    v = [int(w * unit / s) for w in weights]
    v[rng.randrange(len(v))] += unit - sum(v)
    return [x * (1000 // unit) for x in v]


out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    k = K if full else rng.randint(2, K)
    used = list(range(k))
    if kind == "unused":
        used = rng.sample(used, rng.randint(1, k - 1))
    sure = [rng.choice([1.2, 2, 4, 9]) for _ in range(k)]
    out.append("%d %d" % (m, k))
    for _ in range(m):
        truth = rng.randrange(k) if kind == "unused" and rng.random() < 0.4 else rng.choice(used)
        given = truth if truth in used and rng.random() < 0.75 else rng.choice(used)
        w = [rng.random() + 0.05 for _ in range(k)]
        w[truth] += sure[truth] * rng.random()
        if kind == "shy" and truth != 0:
            w[0] += 0.8
        out.append("%d %s" % (given, " ".join(map(str, row(w)))))
print("\n".join(out))
