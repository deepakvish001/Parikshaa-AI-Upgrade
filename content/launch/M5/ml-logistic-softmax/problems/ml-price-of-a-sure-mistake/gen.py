import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b = n, m
    else:
        a, b = rng.randint(1, n), rng.randint(1, m)
        if a == b:
            a += 1
    rain, dry = round(rng.uniform(0.1, 20), 2), round(rng.uniform(0.1, 20), 2)
    if kind == "nil":
        rain, dry = rng.choice([(0.0, dry), (rain, 0.0), (0.0, 0.0)])
    if kind == "even":
        rain = dry = 1.0
    share = rng.choice([0.1, 0.5, 0.9])
    y = [1 if rng.random() < share else 0 for _ in range(a)]
    if kind in ("one", "nil") and rng.random() < 0.5:
        y = [rng.randint(0, 1)] * a
    out.append("%d %d %.2f %.2f" % (a, b, rain, dry))
    out.append(" ".join(map(str, y)))
    for i in range(a):
        row = []
        for _ in range(b):
            if kind == "far":
                v = rng.choice([-1, 1]) * 10 ** rng.uniform(1.4, 5)
            elif kind == "middle":
                v = rng.choice([-1, 1]) * rng.uniform(33, 45)
            elif kind == "full":
                v = rng.gauss(2 if y[i] else -2, 3) * (100 if rng.random() < 0.02 else 1)
            else:
                v = rng.gauss(1 if y[i] else -1, 2)
            row.append("%.3f" % (round(v, 3) + 0.0))
        out.append(" ".join(row))
print("\n".join(out))
