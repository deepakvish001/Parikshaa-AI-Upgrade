import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, q, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        kk, qq, dd = k, q, d
    else:
        kk, qq, dd = rng.randint(1, k), rng.randint(1, q), rng.randint(1, d)
    lo, hi = 0, 255
    if kind == "tie":
        lo = rng.choice([0, 100, 252])
        hi = lo + rng.choice([1, 2, 3])
    pick = (lambda: rng.choice([0, 255])) if kind == "ends" else (lambda: rng.randint(lo, hi))
    inks = [[pick() for _ in range(dd)] for _ in range(kk)]
    dots = [[pick() for _ in range(dd)] for _ in range(qq)]
    if kind == "twins":
        for i in range(kk):
            if rng.random() < 0.5:
                inks[i] = list(inks[rng.randrange(kk)])
        dots = [[min(255, v + rng.randint(0, 1)) for v in rng.choice(inks)] for _ in range(qq)]
    out.append("%d %d %d" % (kk, qq, dd))
    out += [" ".join(map(str, r)) for r in inks + dots]
print("\n".join(out))
