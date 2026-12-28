import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, c, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    cc = c if kind == "full" else rng.randint(1, c)
    mm = m if kind == "full" else rng.randint(1, m)
    curve = [rng.randint(0, 9) if kind != "full" else int(5000 / (1 + d / 9)) + rng.randint(0, 9) for d in range(cc)]
    if kind == "slow":
        for d in range(cc // 2):
            curve[d] = 0
    if sum(curve) == 0:
        curve[-1] = rng.randint(1, 9)
    total = sum(curve)
    p = rng.choice([1, 3, 8, 20]) / 1000
    rides, age, seen = [], [], []
    for i in range(mm):
        r = rng.randint(200, 5000) if rng.random() > 0.1 else 0
        a = rng.randint(0, cc + 1) if kind != "fresh" else rng.randint(0, min(1, cc))
        mean = r * p * sum(curve[:a + 1]) / total
        s = 0 if mean == 0 else min(r, max(0, int(rng.gauss(mean, mean ** 0.5) + 0.5)))
        rides.append(r)
        age.append(a)
        seen.append(s)
    out += ["%d %d" % (cc, mm)] + [" ".join(map(str, v)) for v in (curve, rides, age, seen)]
print("\n".join(out))
