import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = min(1000, 20000 // t) if kind in ("full", "huge") else rng.randint(1, 8)
    hours = rng.randint(10, 1000)
    if kind == "zero":
        rate = rng.choice([0, 0, 1])
    elif kind == "hour":
        rate, hours = rng.randint(0, n * 100), 100
    elif kind == "huge":
        rate, hours = rng.randint(90000, 100000), rng.randint(900, 1000)
    elif kind == "small":
        rate = rng.randint(1, 100)
    else:
        rate = rng.randint(0, n * 100)
    mu = rate * hours / 10000
    wide = 4 * mu ** 0.5 + 2
    k = []
    for _ in range(m):
        r = rng.random()
        if r < 0.8:
            k.append(min(20000, max(0, round(mu + rng.uniform(-wide, wide)))))
        elif r < 0.9:
            k.append(0)
        else:
            k.append(rng.randint(0, min(20000, int(2 * mu) + 5)))
    out += ["%.2f %.2f %d" % (rate / 100, hours / 100, m), " ".join(map(str, k))]
print("\n".join(out))
