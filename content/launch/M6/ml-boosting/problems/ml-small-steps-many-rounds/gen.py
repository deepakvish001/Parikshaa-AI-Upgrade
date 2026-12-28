import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = k if kind in ("full", "tiny") else rng.randint(1, k)
    rate = rng.choice(["1", "0.5", "0.3", "0.1", "0.05"])
    lam = rng.choice(["0", "1", "2.5", "20"])
    rounds = rng.choice([0, 1, 2, 5, 20, 100])
    tol = rng.choice(["0.001", "0.1", "1", "5"])
    top = 30
    if kind in ("full", "tiny"):
        rate = "%.7f" % (rng.uniform(0.000001, 0.000003) if kind == "tiny" else rng.uniform(0.01, 1))
        lam = "%d" % (rng.randint(90000, 100000) if kind == "tiny" else rng.randint(0, 10000))
        rounds = rng.randint(10 ** 10, 10 ** 11) if kind == "tiny" else rng.randint(1, 3000)
        tol = "0.001"
        top = 3 if kind == "tiny" else 1000000
    if kind == "exact":
        rate, lam = "0.5", "0"
    if kind == "sudden":
        rate, lam = "1", "0"
    if kind == "exact":
        gap = ["%.3f" % (rng.choice([-1, 1]) * float(tol) * 2 ** rng.randint(0, 7)) for _ in range(m)]
    else:
        far = 1000 if kind in ("full", "tiny") else rng.choice([2, 20, 1000])
        gap = ["%.3f" % rng.choice([rng.uniform(-far, far), rng.uniform(-far, far), rng.uniform(-far, far), 0]) for _ in range(m)]
    rows = [rng.randint(1, top) for _ in range(m)]
    out += ["%d %s %s %d %s" % (m, rate, lam, rounds, tol), " ".join(gap), " ".join(map(str, rows))]
print("\n".join(out))
