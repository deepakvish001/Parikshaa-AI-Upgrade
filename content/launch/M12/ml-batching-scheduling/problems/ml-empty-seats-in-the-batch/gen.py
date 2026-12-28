import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 8192 if kind in ("full", "long") else rng.choice([3, 10, 40])
    if kind == "full":
        b = rng.choice([7, 32, 64, 100])
    elif kind == "wide":
        b = rng.randint(m, m + 5)
    else:
        b = rng.randint(1, min(m, 9))
    row = [rng.randint(1, top) for _ in range(m)]
    if kind == "spike":
        row = [rng.randint(1, 4) for _ in range(m)]
        row[rng.randrange(m)] = 8192
    if kind == "same":
        row = [row[0]] * m
    if kind == "sorted":
        row.sort()
    out += ["%d %d" % (m, b), " ".join(map(str, row))]
print("\n".join(out))
