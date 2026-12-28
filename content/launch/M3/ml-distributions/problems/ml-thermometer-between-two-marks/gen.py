import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    mean = rng.randint(-100000, 100000) / 100 if kind != "clinic" else 37.0
    sd = rng.randint(10, 10000) / 100 if kind != "clinic" else rng.randint(20, 90) / 100
    first, second = [], []
    for _ in range(m):
        if kind in ("right", "left"):
            a = rng.uniform(5, 29)
            b = a + rng.uniform(0, 29.9 - a) * rng.choice([0.02, 0.3, 1])
            if kind == "left":
                a, b = -a, -b
        elif kind == "across":
            a, b = -rng.uniform(0, 29), rng.uniform(0, 29) * rng.choice([0.01, 1])
        elif kind == "clinic":
            a, b = rng.gauss(0, 1), rng.gauss(0, 1)
        else:
            a, b = rng.uniform(-29.9, 29.9), rng.uniform(-29.9, 29.9) * rng.choice([0.1, 1])
        if rng.random() < 0.5:
            a, b = b, a
        if rng.random() < 0.04:
            b = a
        x, y = [int((mean + sd * v) * 100) / 100 for v in (a, b)]
        first.append(x)
        second.append(y)
    show = lambda row: " ".join("%.2f" % (x + 0.0) for x in row)
    out += ["%d %.2f %.2f" % (m, mean, sd), show(first), show(second)]
print("\n".join(out))
