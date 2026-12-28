import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, k) if kind in ("full", "fullhuge") else (rng.randint(1, n), rng.randint(1, k))
    if kind == "tie":
        s = [rng.choice([-2, 0, 1, 1]) for _ in range(a)]
    elif kind in ("huge", "fullhuge"):
        base = rng.choice([-999000, -5000, 3000, 999000])
        s = [base + rng.randint(-400, 400) / 100 for _ in range(a)]
    elif kind == "wide":
        s = [rng.randint(-10 ** 8, 10 ** 8) / 100 for _ in range(a)]
    else:
        s = [rng.randint(-600, 600) / 100 for _ in range(a)]
    ts = []
    for _ in range(b):
        x = rng.random()
        ts.append(0 if x < 0.25 else rng.randint(1, 100) / 100 if x < 0.6 else rng.randint(100, 10000) / 100 if x < 0.7 else rng.randint(100, 500) / 100)
    out += ["%d %d" % (a, b), " ".join("%.2f" % x for x in s), " ".join("%.2f" % x for x in ts)]
print("\n".join(out))
