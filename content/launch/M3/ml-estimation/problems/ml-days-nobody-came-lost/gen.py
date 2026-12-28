import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "rare", "huge")
    m = n if full else rng.randint(1, n)
    if kind == "rare":
        row = [1] * m
        for _ in range(rng.randint(1, 3)):
            row[rng.randrange(m)] = 2
    elif kind == "ones":
        row = [1 if rng.random() < 0.9 else 2 for _ in range(m)]
    elif kind == "huge":
        mid = rng.choice([800, 5000, 990000])
        row = [rng.randint(mid - 100, mid + 100) for _ in range(m)]
    elif kind == "wide":
        row = [int(10 ** rng.uniform(0, 6)) for _ in range(m)]
    else:
        top = rng.choice([2, 4, 9, 30])
        row = [rng.randint(1, top) for _ in range(m)]
    out += [str(m), " ".join(map(str, row))]
print("\n".join(out))
