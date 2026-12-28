import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "half", "coarse")
    size = k if big else rng.randint(4, k)
    if big:
        m = max(2, int(size * (0.5 if kind == "half" else 0.03)))
    elif kind == "lopsided":
        m = rng.choice([2, size - 2])
    else:
        m = rng.randint(2, size - 2)
    fraud = [1] * m + [0] * (size - m)
    rng.shuffle(fraud)
    top = {"coarse": 20, "ties": 3, "same": 5}.get(kind, 1000000 if big else 30)
    a, b = [], []
    for f in fraud:
        base = rng.gauss(0.6 if f else 0.4, 0.13)
        x = base + rng.gauss(0, 0.06)
        y = base + rng.gauss(0, 0.09)
        if not big and kind != "real":
            x, y = rng.random(), rng.random()
        a.append(int(round(min(1, max(0, x)) * top)))
        b.append(int(round(min(1, max(0, y)) * top)))
    if kind == "same":
        b = [3 * v + 1 for v in a]
        if rng.random() < 0.3:
            b = [7] * size
        if rng.random() < 0.3:
            a = [9 if f else 2 for f in fraud]
    out += [str(size)] + [" ".join(map(str, r)) for r in (a, b, fraud)]
print("\n".join(out))
