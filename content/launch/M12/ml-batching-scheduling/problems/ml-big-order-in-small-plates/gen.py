import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "drip", "giant")
    m = n if big else rng.randint(1, n)
    budget, a, c = rng.randint(1, 8), rng.randint(0, 9), rng.randint(1, 4)
    late = rng.choice([0, 10, 60, 300])
    hi, far = rng.choice([2, 6, 20]), rng.choice([1, 3, 9])
    if kind == "crowd":
        budget, hi, far = rng.randint(1, 3), 3, 9
    if kind == "wide":
        budget, hi = rng.randint(8, 40), rng.choice([4, 12])
    rows = [[0, rng.randint(1, hi), rng.randint(1, far)] for _ in range(m)]
    if kind == "full":
        budget, a, c, late = 512, 20, 1, 10**6
        share = 300000 // (m * t)
        rows = [[0, rng.randint(1, share), rng.randint(1, share)] for _ in range(m)]
    if kind == "drip":
        budget, a, c, late = 1, 1000, 100, 10**7
        rows = [[0, 299000 // m, 299000 // m] for _ in range(m)]
    if kind == "giant":
        budget, a, c, late = 3000, 5, 2, 1000
        rows = [[0, 1, 100] for _ in range(m - 1)] + [[0, 290000, 3]]
        rows.insert(m // 2, rows.pop())
    for r, x in zip(rows, sorted(rng.randint(0, late) for _ in range(m))):
        r[0] = x
    out.append("%d %d %d %d" % (m, budget, a, c))
    out += ["%d %d %d" % tuple(r) for r in rows]
print("\n".join(out))
