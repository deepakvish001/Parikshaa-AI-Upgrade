import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, deep, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    p = 5 if full else rng.randint(1, 4)
    d = deep if full else rng.randint(0, deep)
    top = 1000 if full or kind == "wide" else rng.choice([1, 3, 8])
    a, b = rng.randrange(p), rng.randrange(p)
    ca, cb = rng.randint(top // 4, 3 * top // 4), rng.randint(top // 4, 3 * top // 4)
    out.append("%d %d %d" % (m, p, d))
    for i in range(m):
        x = [rng.randint(0, top) for _ in range(p)]
        if kind == "same":
            x = [rng.choice([2, 5])] * p
        chance = 0.1 + 0.45 * (x[a] > ca) + 0.35 * (x[b] <= cb)
        y = int(rng.random() < chance)
        if kind == "peel":
            # a few bad loans sit at the very end of feature 0, the real cut is in the middle of the last one
            x[0] = 1000 if i % 37 == 0 else rng.randint(0, 900)
            y = 1 if x[0] == 1000 else int(rng.random() < (0.75 if x[-1] * 2 > top else 0.2))
        out.append(" ".join(map(str, x + [y])))
print("\n".join(out))
