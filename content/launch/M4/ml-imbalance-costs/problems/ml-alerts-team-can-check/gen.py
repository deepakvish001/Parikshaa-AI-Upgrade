import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 10000 if kind == "full" else rng.choice([1, 2, 5, 10])
    days = rng.sample(range(100001), 2000 if kind == "full" else rng.randint(1, 5 if n < 100 else 40))
    if kind == "short":
        days = rng.sample(range(100001), max(1, m // 2))
    budget = rng.randint(1, 8) if kind != "full" else 6
    if kind == "short":
        budget = rng.randint(2, 5)
    rate = 0.0 if kind == "none" and rng.random() < 0.5 else (0.05 if kind == "full" else 0.4)
    day = [rng.choice(days) for _ in range(m)]
    fraud = [1 if rng.random() < rate else 0 for _ in range(m)]
    score = [min(1.0, max(0.0, round(rng.gauss(0.6 if f else 0.4, 0.3) * top) / top)) for f in fraud]
    amount = [rng.randint(1, 100000) for _ in range(m)]
    out += ["%d %d" % (m, budget), " ".join(map(str, day)), " ".join("%.4f" % s for s in score), " ".join(map(str, fraud)), " ".join(map(str, amount))]
print("\n".join(out))
