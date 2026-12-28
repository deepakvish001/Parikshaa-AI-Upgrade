import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    rows = n if full else 2 if kind == "two" else rng.randint(2, n)
    late = m if full else rng.randint(1, m)
    wide = d if full else rng.randint(1, d)
    lam = rng.choice(["0.1", "0.5", "1", "2", "10", "100"])
    w = [rng.uniform(-2, 2) for _ in range(wide)]
    b = rng.uniform(-5, 5)

    def make(far, wrong):
        x = [round(rng.uniform(6, 10) * rng.choice([-1, 1]) if far else rng.uniform(-2, 2), 3) for _ in range(wide)]
        if kind == "whole":
            x = [float(rng.randint(-2, 2)) for _ in range(wide)]
        y = b + sum(p * q for p, q in zip(w, x)) + rng.gauss(0, 1) + (rng.choice([-20, 20]) if wrong else 0)
        y = max(-50.0, min(50.0, y))
        return x + [round(y) if kind == "whole" else round(y, 3)]

    far = rng.randrange(rows) if kind in ("far", "full") else -1
    train = [make(i == far, i == far or rng.random() < 0.1) for i in range(rows)]
    if kind == "twins":
        train = [list(rng.choice(train[:max(1, rows // 2)])) for _ in range(rows)]
    out.append("%d %d %d %s" % (rows, late, wide, lam))
    out += [" ".join("%g" % z for z in r) for r in train + [make(False, False) for _ in range(late)]]
print("\n".join(out))
