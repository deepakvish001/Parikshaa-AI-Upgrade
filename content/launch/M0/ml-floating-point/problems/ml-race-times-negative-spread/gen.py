import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        n, d = 3, size
    elif kind == "tall":
        n, d = size, 3
    else:
        n, d = rng.randint(1, size), rng.randint(1, size)
    out.append("%d %d" % (n, d))
    for _ in range(n):
        start = rng.choice([0, 1000, 10 ** 6, 10 ** 8, 10 ** 9, 17 * 10 ** 8, 199 * 10 ** 7])
        if kind in ("clock", "wide", "tall", "close"):
            start = rng.randint(10 ** 9, 199 * 10 ** 7)
        if kind == "watch":
            start = 0
        reach = rng.choice([1, 100, 2000, 6000])
        if kind == "close":
            reach = rng.choice([1, 2, 50])
        cents = [start * 100 + rng.randint(0, reach) for _ in range(d)]
        out.append(" ".join("%d.%02d" % (c // 100, c % 100) for c in cents))
print("\n".join(out))
