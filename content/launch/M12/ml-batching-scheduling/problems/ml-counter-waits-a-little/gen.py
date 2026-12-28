import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "ones", "slow") else rng.randint(1, n)
    b, w, a, c = rng.randint(1, 5), rng.randint(0, 20), rng.randint(1, 12), rng.randint(0, 4)
    top = rng.choice([m, 4 * m, 12 * m])
    if kind == "busy":
        a, top = rng.randint(15, 40), 2 * m
    if kind == "zero":
        w = 0
    if kind == "wide":
        b = m + rng.randint(0, 3)
    if kind == "full":
        b, w, a, c, top = 8, 90000, 20000, 1500, 10**9
    if kind == "ones":
        b, w, a, c, top = 1, 10**9, 10**6, 10**4, 10**9
    if kind == "slow":
        b, w, a, c, top = 32, 50000, 700000, 9000, 10**9
    row = sorted(rng.randint(0, top) for _ in range(m))
    if kind == "burst":
        row = sorted(rng.choice([0, 7, 30, 31, 60]) for _ in range(m))
    out += ["%d %d %d %d %d" % (m, b, w, a, c), " ".join(map(str, row))]
print("\n".join(out))
