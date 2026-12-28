import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "half"):
        balls, m = n - rng.randint(0, n // 100), 20000 // t
        m = min(m, 1000)
    else:
        balls, m = rng.randint(1, n), rng.randint(1, 8)
    if kind == "sure":
        p = rng.choice([0, 1000000])
    elif kind == "half":
        p = rng.randint(400000, 600000)
    elif kind == "rare":
        p = rng.randint(1, 20000)
    elif kind == "coarse":
        p = rng.randint(0, 10) * 100000
    else:
        p = rng.randint(0, 1000000)
    middle = balls * p // 1000000
    ks = []
    for _ in range(m):
        r = rng.random()
        if r < 0.7:
            ks.append(max(0, middle + rng.randint(-90, 90) if balls > 200 else middle + rng.randint(-3, 3)))
        elif r < 0.8:
            ks.append(rng.choice([0, balls, balls + 1]))
        else:
            ks.append(rng.randint(0, balls + 2))
    out += ["%d %.6f %d" % (balls, p / 1000000, m), " ".join(map(str, ks))]
print("\n".join(out))
