import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = k if kind in ("full", "rare") else rng.randint(1, k)
    if kind == "small":
        c = [rng.randint(0, 4) for _ in range(m)]
    elif kind == "even":
        c = [rng.choice([1, 7, 1000])] * m
    elif kind == "big":
        c = [rng.randint(0, 10 ** 9) for _ in range(m)]
    elif kind == "rare":
        c = [rng.choice([0, 0, 1, 2]) for _ in range(m)]
        c[rng.randrange(m)] = 10 ** 9
    else:
        c = [int(10 ** rng.uniform(0, 6)) if rng.random() < 0.9 else 0 for _ in range(m)]
    if sum(c) == 0:
        c[rng.randrange(m)] = 1
    out += [str(m), " ".join(map(str, c))]
print("\n".join(out))
