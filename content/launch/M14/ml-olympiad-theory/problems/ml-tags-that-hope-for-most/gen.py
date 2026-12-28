import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n = n0 if full else rng.randint(1, n0)
    beta = rng.choice(["1", "0.5", "2", "1", "%.2f" % rng.uniform(0.1, 4)])
    way = rng.choice(["rare", "wide", "mild"]) if full or kind == "mix" else kind
    if way == "rare":
        top = rng.choice([0.05, 0.2, 0.4, 0.6])
        p = [rng.uniform(0, top) for _ in range(n)]
    elif way == "steps":
        p = [rng.choice([0, 0.1, 0.25, 0.5, 0.5, 0.9, 1]) for _ in range(n)]
    elif way == "mild":
        mid = rng.uniform(0.1, 0.5)
        p = [min(1, max(0, rng.gauss(mid, 0.1))) for _ in range(n)]
    else:
        p = [rng.random() ** 2 for _ in range(n)]
    out += ["%d %s" % (n, beta), " ".join("%.4f" % q for q in p)]
print("\n".join(out))
