import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

KINDS = ["squared", "absolute", "pinball", "huber", "logistic"]
seed, t, n, L, kind, scale = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for c in range(t):
    k = KINDS[c % 5] if kind == "mix" else kind
    m = n if scale == "full" else rng.randint(1, n)
    leaves = L if scale == "full" else rng.randint(1, L)
    p = "0"
    if k == "pinball":
        p = str(rng.choice([1, 7, 14, 20, 25, 28, 50, 56, 75, 90, 99, rng.randint(1, 99)]))
    if k == "huber":
        p = rng.choice(["0.01", "0.50", "1.00", "2.50", "%.2f" % rng.uniform(0.01, 5)])
    if k == "logistic":
        y = ["%d" % rng.randint(0, 1) for _ in range(m)]
        F = []
        for _ in range(m):
            wide = scale in ("far", "full") and rng.random() < 0.3
            F.append("%d" % rng.choice([-1000, -800, -100, 100, 720, 1000]) if wide else "%.3f" % rng.uniform(-6, 6))
    elif scale == "tie":
        y = ["%d" % rng.randint(-2, 2) for _ in range(m)]
        F = ["%d" % rng.randint(-1, 1) for _ in range(m)]
    else:
        F = ["%.3f" % rng.uniform(-20, 20) for _ in range(m)]
        y = ["%.3f" % (float(f) + rng.gauss(1, 3) * (30 if rng.random() < 0.1 else 1)) for f in F]
    out += ["%s %s %d %d" % (k, p, m, leaves), " ".join(y), " ".join(F), " ".join(str(rng.randrange(leaves)) for _ in range(m))]
print("\n".join(out))
