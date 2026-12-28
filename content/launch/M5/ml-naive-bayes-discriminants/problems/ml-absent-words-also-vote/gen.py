import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, V, m, K, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    k = K if full else rng.randint(1, K)
    nn = n if full else rng.randint(k, max(k, n))
    v = V if full else rng.randint(1, V)
    mm = m if full else rng.randint(1, m)
    alpha = rng.choice([0.01, 0.1, 0.5, 1, 1, 2, 10])
    chance = [[rng.random() for _ in range(v)] for _ in range(k)]
    if kind == "rare":
        chance = [[rng.choice([0.02, 0.05, 0.6]) for _ in range(v)] for _ in range(k)]
    if kind == "same":
        chance = [[rng.choice([0, 1])] * v for _ in range(k)]
    ys = list(range(k)) + [0 if kind == "rare" and rng.random() < 0.8 else rng.randrange(k) for _ in range(nn - k)]
    rng.shuffle(ys)
    out.append("%d %d %d %d %g" % (nn, v, k, mm, alpha))
    for c in ys:
        out.append(str(c) + " " + " ".join("1" if rng.random() < q else "0" for q in chance[c]))
    for _ in range(mm):
        c = rng.randrange(k)
        out.append(" ".join("1" if rng.random() < q else "0" for q in chance[c]))
print("\n".join(out))
