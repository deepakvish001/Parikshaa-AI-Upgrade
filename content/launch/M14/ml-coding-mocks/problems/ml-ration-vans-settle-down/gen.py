import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = 3 if kind == "full" else rng.randint(1, 4)
    k = 12 if kind == "full" else rng.randint(1, 5)
    big = 100 if kind in ("full", "far", "blobs") else rng.choice([2, 4, 9])
    limit = 60 if kind == "full" else (rng.randint(1, 3) if kind == "short" else rng.randint(4, 60))
    if kind in ("full", "blobs"):
        mids = [[rng.randint(10, 90) for _ in range(d)] for _ in range(k)]
        wide = 25 if kind == "full" else 8
        houses = [[min(100, max(0, round(rng.gauss(v, wide)))) for v in rng.choice(mids)] for _ in range(m)]
    elif kind == "far":
        houses = [[rng.randint(50, 70) for _ in range(d)] for _ in range(m)]
    else:
        houses = [[rng.randint(0, big) for _ in range(d)] for _ in range(m)]
    if kind == "far":
        starts = [[rng.choice([0, 100, rng.randint(40, 80)]) for _ in range(d)] for _ in range(k)]
    elif kind == "same":
        one = [rng.randint(0, big) for _ in range(d)]
        starts = [list(one) if rng.random() < 0.6 else [rng.randint(0, big) for _ in range(d)] for _ in range(k)]
    elif kind == "full":
        starts = [rng.choice(houses) for _ in range(k)]
    else:
        starts = [[rng.randint(0, big) for _ in range(d)] for _ in range(k)]
    out.append("%d %d %d %d" % (m, d, k, limit))
    out += [" ".join(map(str, r)) for r in houses + starts]
print("\n".join(out))
