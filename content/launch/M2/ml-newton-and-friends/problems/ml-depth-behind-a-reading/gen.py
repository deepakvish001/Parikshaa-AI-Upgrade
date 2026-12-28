import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def p(c, x):
    return sum(k * x ** i for i, k in enumerate(c))


out = [str(t)]
for _ in range(t):
    how = rng.choice(["up", "down", "wavy", "steep"]) if kind in ("mix", "full") else kind
    q = n if kind == "full" else rng.randint(1, n)
    while True:
        if how in ("up", "down"):
            m = rng.randint(1, 8)
            lo, hi = round(rng.uniform(0, 1), 2), round(rng.uniform(1.5, 3.5), 2)
            c = [round(rng.uniform(0, 5), 2) for _ in range(m + 1)]
            c[1] = round(c[1] + 0.5, 2)
            if how == "down":
                c = [-k for k in c]
        elif how == "steep":
            m = rng.randint(4, 8)
            lo, hi = 0.0, round(rng.uniform(2, 3.5), 2)
            c = [round(rng.uniform(-3, 3), 2), round(rng.uniform(0.01, 0.2), 2)] + [0.0] * (m - 2) + [round(rng.uniform(0.5, 3), 2)]
        else:
            m = rng.randint(3, 6)
            lo, hi = round(rng.uniform(-3, -1), 2), round(rng.uniform(1, 3), 2)
            c = [round(rng.uniform(-6, 6), 2) for _ in range(m + 1)]
        if abs(p(c, lo) - p(c, hi)) > 1:
            break
    a, b = p(c, lo), p(c, hi)
    x0 = round(lo + (hi - lo) * rng.uniform(0.08, 0.92), 3)
    ys = [a + (b - a) * rng.uniform(0.01, 0.99) for _ in range(q)]
    steps = 40 if kind == "full" else rng.choice([1, 2, 3, 5, 8, 20, 60])
    out += ["%d %d %d %.2f %.2f %.3f" % (q, m, steps, lo, hi, x0), " ".join("%.2f" % k for k in c), " ".join("%.3f" % v for v in ys)]
print("\n".join(out))
