import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    atol = rng.choice([0, 0.5, 1, 2])
    rtol = rng.choice([0, 0.01, 0.001, 0.125])
    if kind in ("both", "full"):
        atol, rtol = rng.choice([0.5, 1, 2]), rng.choice([0.01, 0.001])
    a, b = [], []
    for _ in range(m):
        size = atol / rtol * rng.choice([0.25, 0.5, 1, 1, 2, 4]) if atol and rtol else rng.choice([1, 40, 1000])
        x = round(size * rng.choice([-1, 1]) + rng.randint(-3, 3) * 0.25, 2)
        y = x + rng.randint(-12, 12) * 0.25 * (1 if size < 4000 else 2)
        if kind == "sign" and rng.random() < 0.4:
            y = -x
        if kind == "large":
            x = float(rng.randint(-10 ** 11, 10 ** 11))
            y = x * (1 + rng.choice([0.0005, 0.002, 0.02, 0.2]))
        x, y = "%.2f" % x, "%.2f" % y
        if kind == "special" or rng.random() < 0.03:
            if rng.random() < 0.7:
                x = rng.choice(["inf", "-inf", "nan", x])
            if rng.random() < 0.7:
                y = rng.choice(["inf", "-inf", "nan", y])
        if rng.random() < 0.5:
            x, y = y, x
        a.append(x)
        b.append(y)
    out += ["%d %s %s" % (m, rtol, atol), " ".join(a), " ".join(b)]
print("\n".join(out))
