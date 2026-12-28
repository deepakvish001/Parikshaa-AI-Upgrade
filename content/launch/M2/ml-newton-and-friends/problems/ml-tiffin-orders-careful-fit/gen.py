import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    k = rng.choice(["near", "zero", "samex", "wild", "few"]) if kind == "mix" else kind
    m = n if kind in ("full", "even") else rng.randint(1, 3) if k == "few" else rng.randint(4, max(4, n))
    a, b, c = rng.uniform(1, 9), rng.uniform(-1.5, 1.2), rng.uniform(0, 20)
    xs = [rng.randint(0, 300) / 100 for _ in range(m)]
    if k == "samex":
        xs = [xs[0]] * m
    ys = [round(c + a * math.exp(b * u) + rng.gauss(0, 0.5), 1) for u in xs]
    sa, sb, sc = a + rng.uniform(-1, 1), max(-2, min(1.5, b + rng.uniform(-0.4, 0.4))), c + rng.uniform(-3, 3)
    damp = rng.choice(["0.01", "0.1", "1", "10"])
    if k == "zero":
        sa = 0
    if k == "wild":
        sa, sb, sc = rng.choice([-1, 1]) * rng.uniform(0.05, 3), rng.uniform(-2, 1.5), rng.uniform(-20, 20)
        damp = rng.choice(["0.0001", "0.001", "0.01"])
    out.append("%d %d %s" % (m, 40 if kind == "full" else rng.randint(1, 14), damp))
    out.append("%.2f %.2f %.2f" % (max(-20, min(20, sa)), sb, max(-20, min(20, sc))))
    out.append(" ".join("%.2f" % u for u in xs))
    out.append(" ".join("%.1f" % v for v in ys))
print("\n".join(out))
