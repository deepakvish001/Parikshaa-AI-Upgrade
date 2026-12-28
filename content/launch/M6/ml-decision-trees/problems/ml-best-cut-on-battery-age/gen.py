import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    kk = k if full else rng.randint(1, k)
    top = 100000 if full else rng.choice([2, 4, 8, 20])
    step = 1 if full else rng.choice([25, 100, 150])
    ages = [rng.randint(0, top) * step / 100 for _ in range(m)]
    turn = rng.randint(0, top) * step / 100
    if kind == "mirror":
        half = [rng.randrange(kk) for _ in range((m + 1) // 2)]
        faults = (half + half[::-1])[:m] if m % 2 == 0 else half + half[-2::-1]
        ages = [i * min(step, 100) / 100 for i in range(m)]
    else:
        faults = [rng.randrange(kk) if rng.random() < 0.4 else (0 if a <= turn else kk - 1) for a in ages]
    part = rng.randint(1, 200) if full else rng.choice([1, 1, 2, max(1, m // 3), max(1, m // 2)])
    out += ["%d %d %d" % (m, kk, part), " ".join("%.2f" % a for a in ages), " ".join(map(str, faults))]
print("\n".join(out))
