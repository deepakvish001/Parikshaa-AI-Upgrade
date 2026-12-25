import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind, top = A[1], A[2], A[3], A[4]
k = min(k, n)
if kind == "one":
    sizes = [1] * k
    sizes[-1] = n - k + 1
else:
    cuts = sorted(rng.sample(range(1, n), k - 1)) if k > 1 else []
    ends = cuts + [n]
    sizes = [e - s for s, e in zip([0] + cuts, ends)]
print(k)
for m in sizes:
    lane = []
    for j in range(m):
        t, w = rng.randint(1, top), rng.randint(0, top)
        if kind == "hidden":
            # cheap and slow in front, dear and fast behind
            if j % 3 == 2:
                t, w = 1, top
            else:
                t, w = rng.randint(max(1, top // 2), top), rng.randint(0, 1)
        elif kind == "rising":
            w = min(top, j * top // max(1, m - 1))
            t = max(1, top - w)
        elif kind == "falling":
            w = max(0, top - j * top // m)
            t = max(1, top - w)
        elif kind == "same":
            t, w = 1, 1
        elif kind == "ties":
            t = rng.randint(1, max(1, top // 2))
            w = t * rng.randint(0, 2)
        elif kind == "zero":
            w = 0 if rng.random() < 0.6 else w
        elif kind == "ends":
            t, w = (top, 0) if j < m // 2 else (1, top)
        elif kind == "two":
            t, w = rng.choice([(1, top), (top, 1)])
        lane.append((t, w))
    print(m)
    for t, w in lane:
        print(t, w)
