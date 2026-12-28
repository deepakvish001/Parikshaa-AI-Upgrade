import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "wide") else rng.randint(1, n)
    if kind == "wide":
        bins = 2000
    elif kind == "full":
        bins = rng.choice([10, 15, 100, 1000])
    elif kind == "border":
        bins = rng.choice([1, 2, 4, 5, 8, 10])
    else:
        bins = rng.randint(1, 12)
    chance, sick = [], []
    for _ in range(m):
        if kind == "border":
            c = 10000 // bins * rng.randint(0, bins)
        elif kind == "ends":
            c = rng.choice([0, 1, 9999, 10000, 10000])
        elif kind == "sure":
            c = 10000 - min(10000, int(rng.expovariate(1 / 900)))
        else:
            c = rng.randint(0, 10000)
        chance.append(c)
        p = c / 10000
        if kind in ("full", "wide", "sure"):
            p = 0.5 + (p - 0.5) * 0.6
        sick.append(1 if rng.random() < p else 0)
    out += ["%d %d" % (m, bins), " ".join(map(str, chance)), " ".join(map(str, sick))]
print("\n".join(out))
