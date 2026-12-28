import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
CENTRE = [500, 0.3, 185, 12000, 4, 60]
SCALE = [20, 0.05, 9, 900, 0.8, 12]
out = [str(t)]
for _ in range(t):
    d = rng.randint(2, 5)
    cols = rng.sample(range(6), d)
    if 3 not in cols:
        cols[0] = 3
    w = [rng.choice([-1, 1]) * rng.uniform(0.6, 1.4) for _ in range(d)]
    size = sum(v * v for v in w) ** 0.5
    w = [v / size for v in w]
    side = rng.choice([-1, 1])
    b = side * (1.0 if kind == "lean" else 0.5)
    move = -side * 1.3 if kind == "shift" else 0.0
    flat = kind == "flat"
    noise = 0.35

    def show(u):
        row = ["%.4f" % (CENTRE[c] + SCALE[c] * v) for c, v in zip(cols, u)]
        return " ".join(row + (["7.5000"] if flat else []))

    out.append("%d %d %d" % (n, d + flat, m))
    for i in range(n):
        while True:
            u = [rng.gauss(0, 1) for _ in range(d)]
            s = sum(x * y for x, y in zip(u, w)) + b
            if i > 1 or abs(s) > 0.3 and (s > 0) == (i == 0):
                break
        mark = 1 if s + (rng.gauss(0, noise) if i > 1 else 0) >= 0 else 0
        if i > 1 and rng.random() < 0.03:
            mark = 1 - mark
        out.append(show(u) + " %d" % mark)
    for _ in range(m):
        while True:
            u = [rng.gauss(0, 1) + move * v for v in w]
            if abs(sum(x * y for x, y in zip(u, w)) + b) > 0.4:
                break
        out.append(show(u))
print("\n".join(out))
