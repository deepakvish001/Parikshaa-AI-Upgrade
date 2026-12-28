import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = r = min(1000, 10000 // t) if kind in ("full", "tiny", "least") else rng.randint(1, n)
    if kind == "sure":
        p = 100000
    elif kind == "tiny":
        p = rng.randint(1, 60)
    elif kind == "least":
        p = rng.randint(1, 12)
    elif kind == "tie":
        p = rng.choice([1, 2, 3, 5, 10, 12, 15, 20, 30, 50, 60, 70, 90]) * 1000
    elif kind == "big":
        p = rng.randint(60000, 99999)
    else:
        p = rng.randint(1000, 100000)
    mean = 100000 / p
    k = [min(1000000, max(1, round(rng.expovariate(1) * mean) + rng.randint(0, 2))) for _ in range(m)]
    if kind == "tie":
        q = []
        for _ in range(r):
            exact = [1 - (1 - p / 100000) ** b for b in (1, 2, 3)]
            good = [v for v in exact if abs(v - round(v, 4)) < 1e-10 and v <= 0.999]
            q.append(round(rng.choice(good), 4))
    else:
        q = [rng.randint(1, 9990) / 10000 for _ in range(r)]
    out += ["%.5f %d %d" % (p / 100000, m, r), " ".join(map(str, k)), " ".join("%.4f" % v for v in q)]
print("\n".join(out))
