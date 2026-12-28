import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, k))
    if kind == "square":
        a = b
    # lines with an odd last digit far down never meet a mean of 3-decimal numbers
    kl_line = rng.randint(1, 60) / 100 + 0.0000137
    var_line = rng.randint(1, 30) / 100 + 0.0000137
    mu = [[0.0] * b for _ in range(a)]
    lv = [[0.0] * b for _ in range(a)]
    for j in range(b):
        mood = rng.choice(["silent", "stuck", "work", "edge"])
        home = rng.uniform(-2, 2) if mood == "stuck" else 0.0
        wide = {"silent": 0.05, "stuck": 0.1, "work": 1.5, "edge": 0.5}[mood]
        level = {"silent": 0.0, "stuck": -1.0, "work": -2.5, "edge": -0.3}[mood]
        for i in range(a):
            mu[i][j] = max(-10, min(10, rng.gauss(home, wide)))
            lv[i][j] = rng.gauss(level, 0.1)
            if kind == "wild" and rng.random() < 0.2:
                lv[i][j] = rng.choice([-1, 1]) * rng.choice([15, 25, 800, 10000])
    if kind == "wild":
        kl_line *= 10
    out.append("%d %d %.7f %.7f" % (a, b, kl_line, var_line))
    out += [" ".join("%.3f" % v for v in row) for row in mu + lv]
print("\n".join(out))
