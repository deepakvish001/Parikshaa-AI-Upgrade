import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, budget, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
full = kind in ("full", "lopsided")
for _ in range(t):
    m = n if full else rng.randint(1, n)
    k = d if full else rng.randint(1, d)
    leaves = budget if full else rng.randint(1, budget)
    low = rng.randint(1, 3) if m > 6 else 1
    if kind == "tie":
        low = 1
        half = [rng.randint(-3, 3) for _ in range((m + 1) // 2)]
        y = (half + [v + 20 for v in half])[:max(1, 2 * (m // 2))]
        m = len(y)
        rows = [[i + 1] + [rng.randint(0, 2) for _ in range(k - 1)] for i in range(m)]
    elif kind in ("steps", "lopsided"):
        rows = [[round(rng.uniform(-50, 50), 2) for _ in range(k)] for _ in range(m)]
        y = [round(rng.gauss(0, 12)) if r[0] > 20 else rng.randint(-2, 2) + (3 if r[-1] > 0 else 0) for r in rows]
    elif full:
        rows = [[round(rng.uniform(-1000, 1000), 2) for _ in range(k)] for _ in range(m)]
        y = [round(12 * (r[0] > 300) - 9 * (r[1] > -200) * (r[0] < 0) + rng.gauss(0, 6)) for r in rows]
    else:
        rows = [[rng.randint(0, 4) for _ in range(k)] for _ in range(m)]
        y = [rng.choice([0, 0, 1, 2, 9]) for _ in range(m)]
    y = [max(-50, min(50, v)) for v in y]
    out += ["%d %d %d %d" % (m, k, leaves, low), " ".join(map(str, y))]
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
