import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    gap = 30 if kind == "gaps" else 1 if kind in ("daily", "full") else 4
    day = rng.randint(1, 50)
    if kind in ("late", "full"):
        day = rng.randint(90000000, 98000000)
    half = rng.randint(3, 12)
    if kind == "slow":
        half = rng.randint(300, 1000)
    if kind == "full":
        half = rng.choice([30, 365, 1000])
    days, sales = [], []
    base, step = rng.randint(100, 500), rng.randint(-3, 3)
    for i in range(m):
        days.append(day)
        v = base + step * (i % 60) + rng.randint(-20, 20)
        if kind == "flat":
            v = base
        if kind == "wild":
            v = rng.choice([0, 1000])
        sales.append(max(0, min(1000, v)))
        day += rng.randint(1, gap)
    out += ["%d %d" % (m, half), " ".join(map(str, days)), " ".join(map(str, sales))]
print("\n".join(out))
