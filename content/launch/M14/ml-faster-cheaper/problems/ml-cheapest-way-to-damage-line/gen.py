import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if t == 1 else rng.randint(max(1, n // 2), n)
    if kind == "tie":
        c = [rng.randint(1, 3) for _ in range(m)]
    elif kind == "same":
        c = [rng.randint(1, 9)] * m
    elif kind == "rise":
        c = sorted(rng.randint(1, 1000000) for _ in range(m))
    elif kind == "hill":
        c = [1 + 1000000 * min(i, m - 1 - i) // m + rng.randint(0, 500) for i in range(m)]
    elif kind == "spike":
        c = [rng.randint(500000, 1000000) if rng.random() < 0.6 else rng.randint(1, 300) for _ in range(m)]
    else:
        c = [rng.randint(1, 60) for _ in range(m)]
    out += [str(m), " ".join(map(str, c))]
print("\n".join(out))
