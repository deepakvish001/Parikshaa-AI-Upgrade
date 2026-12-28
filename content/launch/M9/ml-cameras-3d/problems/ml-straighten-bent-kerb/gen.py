import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    most = rng.randint(1, 4) if kind == "short" else rng.randint(15, 50)
    tol = rng.choice(["0.01", "0.001"]) if kind == "short" else rng.choice(["0.0001", "0.000001", "0.00000001"])
    fx, fy = round(rng.uniform(300, 1500), 2), round(rng.uniform(300, 1500), 2)
    cx, cy = round(rng.uniform(300, 900), 2), round(rng.uniform(200, 700), 2)
    if kind == "side":
        k = [0, 0, rng.uniform(-0.04, 0.04), rng.uniform(-0.04, 0.04), 0]
    else:
        k = [rng.uniform(-0.15, 0.4), rng.uniform(-0.02, 0.1), rng.uniform(-0.02, 0.02), rng.uniform(-0.02, 0.02), rng.uniform(-0.01, 0.05)]
    out += ["%d %d %s" % (m, most, tol), "%.2f %.2f %.2f %.2f" % (fx, fy, cx, cy), " ".join("%.5f" % a for a in k)]
    for _ in range(m):
        r = rng.choice([0.05, 0.4, 0.65])
        out.append("%.2f %.2f" % (cx + fx * rng.uniform(-r, r), cy + fy * rng.uniform(-r, r)))
print("\n".join(out))
