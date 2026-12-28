import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, e, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = e if kind in ("full", "long") else rng.randint(1, e)
    alpha, beta = rng.choice([0.01, 0.03, 0.05, 0.1, 0.23]), rng.choice([0.01, 0.07, 0.1, 0.2, 0.37])
    if kind == "loose":
        alpha, beta = rng.choice([0.31, 0.37]), rng.choice([0.33, 0.39])
    if kind == "long":
        alpha, beta = 0.001, 0.001
    out.append("%d %g %g" % (m, alpha, beta))
    high, low = math.log((1 - beta) / alpha), math.log(beta / (1 - alpha))
    made = 0
    while made < m:
        p = round(rng.uniform(0.05, 0.9), 3)
        q = round(rng.uniform(0.05, 0.9), 3)
        if kind in ("close", "full", "long"):
            q = round(min(0.95, max(0.03, p + rng.choice([-1, 1]) * rng.uniform(0.03, 0.08))), 3)
        if kind == "long":
            q = round(p + 0.01, 3)
        if p == q:
            continue
        rate = rng.choice([p, q, (p + q) / 2, rng.random()])
        size = n if kind == "long" else rng.randint(1, n)
        text = "".join("1" if rng.random() < rate else "0" for _ in range(size))
        if kind == "turn":
            text = "0" * (size // 2) + "1" * (size - size // 2)
            text = text if rng.random() < 0.5 else text[::-1]
        a, b = math.log(q / p), math.log((1 - q) / (1 - p))
        s, fine = 0.0, True
        for c in text:
            s += a if c == "1" else b
            if min(abs(s - high), abs(s - low)) < 1e-7:
                fine = False
        if fine:
            out.append("%g %g %s" % (p, q, text))
            made += 1
print("\n".join(out))
