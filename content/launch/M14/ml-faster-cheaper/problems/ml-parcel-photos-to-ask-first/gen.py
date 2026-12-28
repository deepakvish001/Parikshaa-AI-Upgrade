import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, b, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("wide", "clump", "chain")
    m = n if big else rng.randint(1, n)
    c = 4 if big else rng.randint(2, 5)
    k = 4 if big else rng.randint(1, 3)
    take = min(b, m) if big else rng.randint(1, min(b, m))
    step = {"tie": 100, "same": 500}.get(kind, 1)
    if kind == "wide":
        reach, d = 1000, 700
    elif kind == "clump":
        reach, d = 3, 40
    elif kind == "chain":
        reach, d = 1000, 100
    else:
        reach = rng.choice([1, 3, 6])
        d = rng.choice([0, 1, 2, 3, 5, 9])
    hearts = [[rng.randint(-900, 900) for _ in range(k)] for _ in range(60)]
    out.append("%d %d %d %d %d" % (m, c, k, take, d))
    for i in range(m):
        cuts = sorted(rng.randint(0, 1000 // step) * step for _ in range(c - 1))
        row = [y - x for x, y in zip([0] + cuts, cuts + [1000])]
        if kind == "clump":
            h = rng.choice(hearts)
            spot = [v + rng.randint(-reach, reach) for v in h]
        elif kind == "chain":
            spot = [rng.randint(-10, 10) * 100] + [0] * (k - 1)
            spot[1] = rng.randint(-10, 10) * 100
        else:
            spot = [rng.randint(-reach, reach) for _ in range(k)]
        out.append(" ".join(map(str, row + spot)))
print("\n".join(out))
