import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m, d = rng.randint(1, n), 2 * rng.randint(1, 8)
    start, base = rng.randint(0, 60), rng.choice([2, 7, 10, 100, 10000])
    if kind == "far":
        start = rng.randint(700000, 1000000)
    if kind == "wide":
        m, d = n, 512
    if kind == "tall":
        m, d, start, base = n, 12, rng.randint(0, 1000000), 10000
    if kind == "bases":
        base = rng.randint(2, 100000)
    out.append("%d %d %d %d" % (m, d, start, base))
print("\n".join(out))
