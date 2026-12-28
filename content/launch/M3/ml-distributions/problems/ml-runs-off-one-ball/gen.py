import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
WHOLE = 1000000
out = [str(t)]
for _ in range(t):
    k = n if kind == "full" else rng.randint(1, n)
    if kind == "two":
        k = 2
    if kind == "certain":
        parts = [0] * k
        parts[rng.randrange(k)] = WHOLE
    elif kind == "coarse":
        parts = [0] * k
        for _ in range(10):
            parts[rng.randrange(k)] += WHOLE // 10
    else:
        cuts = sorted(rng.randint(0, WHOLE) for _ in range(k - 1))
        parts = [b - a for a, b in zip([0] + cuts, cuts + [WHOLE])]
    if kind == "two":
        runs = [0, 1]
    elif kind == "same":
        runs = [rng.randint(-1000, 1000)] * k
    elif kind in ("full", "wide"):
        runs = [rng.randint(-1000, 1000) for _ in range(k)]
    elif kind == "high":
        runs = [rng.randint(990, 1000) for _ in range(k)]
    else:
        runs = [rng.randint(-5, 6) for _ in range(k)]
    out += [str(k), " ".join(map(str, runs)), " ".join("%.6f" % (p / WHOLE) for p in parts)]
print("\n".join(out))
