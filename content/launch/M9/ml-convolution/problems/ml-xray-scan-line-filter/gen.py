import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    K = k if kind == "full" else rng.randint(1, k)
    d = rng.randint(1, 4)
    if kind == "full":
        d = rng.choice([1, 3, 64])
    if kind == "far":
        d = rng.choice([m, m + 1, max(1, m - 1), 50000])
    if kind == "same":
        x = [rng.randint(1, 9)] * m
    else:
        x = [rng.randint(-100000, 100000) / 100 for _ in range(m)]
    w = [rng.randint(-1000, 1000) / 100 for _ in range(K)]
    out += ["%d %d %d" % (m, K, d), " ".join("%.2f" % v for v in x), " ".join("%.2f" % v for v in w)]
print("\n".join(out))
