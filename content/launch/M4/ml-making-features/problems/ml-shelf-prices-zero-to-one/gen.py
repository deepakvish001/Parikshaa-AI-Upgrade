import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "equal":
        p = [rng.randint(0, 9999) / 100] * m
        if i % 3 == 0:
            p[rng.randrange(m)] += 0.01
    elif kind == "few":
        p = [rng.randint(1, 4) * 10.0 for _ in range(m)]
    elif kind == "far":
        p = [99000 + rng.randint(0, 100000) / 100 for _ in range(m)]
    else:
        p = [rng.randint(0, 10000000) / 100 for _ in range(m)]
    out += [str(m), " ".join("%.2f" % x for x in p)]
print("\n".join(out))
