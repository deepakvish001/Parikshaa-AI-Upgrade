import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
# questions whose needed precision is exactly 1: recall, beta, target
EXACT = [("0.250", "1.0", "0.400"), ("1.000", "2.0", "1.000"), ("0.600", "1.0", "0.750"), ("1.000", "0.7", "1.000"), ("0.500", "0.5", "0.833"), ("0.500", "0.5", "0.834"), ("0.250", "0.5", "0.625"), ("0.500", "2.0", "0.555"), ("0.500", "2.0", "0.556")]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    out.append(str(m))
    for _ in range(m):
        if kind == "exact" and rng.random() < 0.6:
            out.append(" ".join(rng.choice(EXACT)))
            continue
        r = rng.randint(0, 1000) / 1000 if kind != "low" else rng.randint(0, 300) / 1000
        b = rng.choice([0.5, 1.0, 2.0]) if kind == "plain" else rng.randint(1, 50) / 10
        if kind == "near":
            top = (1 + b * b) * r / (b * b + r)
            goal = top + rng.randint(-2, 2) / 1000
        elif kind == "low":
            goal = rng.random()
        else:
            goal = r * rng.uniform(0.3, 1.4)
        goal = min(1.0, max(0.001, goal))
        out.append("%.3f %.1f %.3f" % (r, b, goal))
print("\n".join(out))
