import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    nn = n if kind in ("full", "long") else rng.randint(1, n)
    mm = m if kind == "full" else rng.randint(1, m)
    if kind == "rare":
        counts = [1000] + [rng.choice([0, 0, 1, 3]) for _ in range(mm)]
    elif kind in ("often", "long"):
        counts = [rng.choice([0, 0, 1, 3]) for _ in range(mm)] + [1000]
    elif kind == "gaps":
        counts = [rng.choice([0, 0, rng.randint(1, 1000)]) for _ in range(mm + 1)]
    else:
        counts = [rng.randint(0, 1000) for _ in range(mm + 1)]
    if sum(counts) == 0:
        counts[rng.randint(0, mm)] = rng.randint(1, 1000)
    out += ["%d %d" % (nn, mm), " ".join(map(str, counts))]
print("\n".join(out))
