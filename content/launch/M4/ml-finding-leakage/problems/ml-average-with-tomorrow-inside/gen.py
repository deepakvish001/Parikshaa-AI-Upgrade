import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "single") else rng.randint(1, n)
    if kind == "full":
        meters, days, w = [rng.randint(1, 1000000000) for _ in range(150)], 400, 28
    elif kind == "single":
        meters, days, w = [1000000000], 20000, 1000
    elif kind == "next":
        first = rng.randint(1, 50)
        meters, days, w = [first, first + 1, first + 2], rng.randint(1, 4), rng.randint(1, 9)
    elif kind == "gaps":
        meters, days, w = [rng.randint(1, 9), 1000000000 - rng.randint(0, 9)], 60, rng.randint(2, 15)
    else:
        meters, days, w = [rng.randint(1, 5) for _ in range(3)], 9, rng.randint(1, 5)
    out.append("%d %d %s" % (m, w, rng.choice(["0", "2.5", "777.7"])))
    for _ in range(m):
        out.append("%d %d %.1f" % (rng.choice(meters), rng.randint(0, days), rng.randint(0, 10000) / 10))
print("\n".join(out))
