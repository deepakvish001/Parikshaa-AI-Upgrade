import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    p, q = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    r = rounds if full else rng.randint(1, rounds)
    X = [[round(max(-10, min(10, rng.gauss(0, 1.5))), 2) for _ in range(q)] for _ in range(p)]
    sensors = max(1, q // 3)
    group = [rng.randrange(sensors) * (2 if 2 * sensors <= q else 1) for _ in range(q)]
    true = [rng.choice([-3, -1, 2, 4]) if group[j] % 4 == 0 and rng.random() < 0.6 else 0 for j in range(q)]
    y = [round(max(-100, min(100, sum(a * b for a, b in zip(row, true)) + rng.gauss(0, 0.5))), 2) for row in X]
    top = sum(x * x for row in X for x in row) / p + 0.05
    if kind == "wide":
        top = top / 8 + 3
    step = max(0.00001, int(min(10.0, 0.95 / top) * 100000) / 100000)
    a, b, c = round(rng.uniform(0, 0.8), 2), round(rng.uniform(0, 1), 2), round(rng.uniform(0, 1.2), 2)
    if kind == "nogroup":
        a, c = round(rng.uniform(0.5, 4), 2), 0
    if kind == "onlygroup":
        a, b = 0, 0
    if kind == "free":
        a, b, c = 0, 0, 0
    if kind == "strong":
        a, b, c = round(rng.uniform(1, 6), 2), round(rng.uniform(0, 9), 2), round(rng.uniform(1, 6), 2)
    out += ["%d %d %d %.5f %.2f %.2f %.2f" % (p, q, r, step, a, b, c), " ".join(map(str, group)), " ".join("%.2f" % v for v in y)]
    out += [" ".join("%.2f" % v for v in row) for row in X]
print("\n".join(out))
