import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    m = rng.randint(1, n)
    if kind == "close":
        d = rng.randint(1, 2 * n)
    elif kind == "over":
        d = rng.randint(1, max(1, m))
    elif kind == "huge":
        d = 10 ** rng.randint(6, 14) * rng.randint(1, 10)
    elif kind == "full":
        m = n
        d = rng.choice([m, m + 1, m * m, m * m * 5, 10 ** 15 - rng.randint(0, 999)])
    else:
        d = rng.randint(1, 10 ** rng.randint(1, 15))
    out.append("%d %d" % (m, d))
print("\n".join(out))
