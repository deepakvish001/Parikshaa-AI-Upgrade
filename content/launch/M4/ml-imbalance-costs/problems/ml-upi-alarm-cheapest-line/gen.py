import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 10000 if kind in ("full", "real") else rng.choice([1, 2, 4])
    fraud, scores = [], []
    for _ in range(m):
        f = 1 if rng.random() < (0.02 if kind in ("full", "real") else 0.5) else 0
        if kind == "none":
            f = 0
        if kind == "all":
            f = 1
        v = min(1.0, max(0.0, rng.gauss(0.7 if f else 0.3, 0.2))) if top == 10000 else rng.random()
        fraud.append(f)
        scores.append(round(round(v * top) / top, 4))
    if kind == "tie":
        miss = noise = rng.randint(1, 3)
    else:
        miss, noise = rng.randint(1, 10000), rng.randint(1, 200)
    out += ["%d %d %d" % (m, miss, noise), " ".join("%.4f" % x for x in scores), " ".join(map(str, fraud))]
print("\n".join(out))
