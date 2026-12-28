import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "many"):
        a, c, s = n, d, steps
    else:
        a, c, s = rng.randint(2, n), rng.randint(1, d), rng.randint(1, steps)
        if a == c:
            a += 1
    lam = rng.choice([0.01, 0.05, 0.5] if kind in ("apart", "sure") else [0.1, 0.5, 1, 5])
    size = {"plain": 0, "sure": 40, "apart": 0, "near": 1, "many": 1, "full": 15}[kind]
    start = [max(-100, min(100, rng.gauss(0, size))) if size else 0.0 for _ in range(c + 1)]
    out.append("%d %d %d %.3f" % (a, c, s, lam))
    out.append(" ".join("%.3f" % (round(v, 3) + 0.0) for v in start))
    hidden = [rng.gauss(0, 1) for _ in range(c + 1)]
    for i in range(a):
        x = [round(max(-10, min(10, rng.gauss(0, 2))), 3) + 0.0 for _ in range(c)]
        if kind == "apart" and i % 4 == 0:
            x = [round(max(-10, min(10, 5 * v)), 3) + 0.0 for v in x]
        z = hidden[0] + sum(p * q for p, q in zip(hidden[1:], x))
        y = int(z > 0) if kind == "apart" else int(z + rng.gauss(0, 1.5) > 0)
        out.append(" ".join("%.3f" % v for v in x) + " %d" % y)
print("\n".join(out))
