import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "uneven")
    nn = n if big else rng.randint(3, n)
    kk = min(k, nn) if big else rng.randint(3, min(k, nn))
    mm = m if big else rng.randint(1, m)
    if big:
        brakes = rng.sample(range(0, 200001, 50), mm - 1) + [0]
    else:
        brakes = rng.sample([0, 1, 2, 3, 5, 8, 13, 20, 40, 100, 1000, 1000000], mm)
    rng.shuffle(brakes)
    reach = 20 if big else rng.choice([1, 3, 20])
    true, noise = rng.uniform(-2, 2), rng.choice([1, 5, 15, 40])
    if kind == "uneven":
        fold = [0 if rng.random() < 0.9 else rng.randint(0, kk - 1) for _ in range(nn)]
    elif kind == "lopsided":
        fold = [min(rng.randint(0, kk - 1), rng.randint(0, kk - 1)) for _ in range(nn)]
    else:
        fold = [rng.randint(0, kk - 1) for _ in range(nn)]
    for j, i in enumerate(rng.sample(range(nn), kk)):
        fold[i] = j
    while len(set(fold)) < kk:
        fold = [i % kk for i in range(nn)]
    x = [rng.randint(-reach, reach) for _ in range(nn)]
    if kind == "zeros":
        x = [v if rng.random() < 0.3 else 0 for v in x]
    shift = [rng.uniform(-2, 2) if kind != "full" else rng.uniform(-0.5, 0.5) for _ in range(kk)]
    y = [max(-100, min(100, round((true + shift[f]) * v + rng.gauss(0, noise)))) for v, f in zip(x, fold)]
    out += ["%d %d %d" % (nn, kk, mm), " ".join(map(str, brakes)), " ".join(map(str, x)), " ".join(map(str, y)), " ".join(map(str, fold))]
print("\n".join(out))
