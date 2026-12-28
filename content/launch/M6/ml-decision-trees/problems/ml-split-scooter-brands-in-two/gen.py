import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "busy", "skew")
    m = n if full else rng.randint(1, n)
    q = k if full else rng.randint(1, k)
    base = [rng.randint(100, 900) for _ in range(q)]
    if kind == "few":
        base = [rng.choice([100, 200, 300]) for _ in range(q)]
    weight = [1.0 / (i + 1) for i in range(q)] if kind == "skew" else None
    if weight:
        rng.shuffle(weight)
    brand = rng.choices(range(q), weights=weight, k=m)
    if kind == "flat":
        cost = [250] * m
    elif kind == "few":
        cost = [base[b] for b in brand]
    elif kind == "tiny":
        cost = [rng.randint(1, 3) for b in brand]
    elif kind == "busy":
        # dear brands have few repairs, cheap brands have many
        cost = [min(1000, max(1, base[b] + rng.randint(-90, 90))) for b in brand]
        for i in range(0, m, 97):
            brand[i] = 0
            cost[i] = 1000
    else:
        cost = [min(1000, max(1, base[b] + rng.randint(-150, 150))) for b in brand]
    out += ["%d %d" % (m, q), " ".join(map(str, brand)), " ".join(map(str, cost))]
print("\n".join(out))
