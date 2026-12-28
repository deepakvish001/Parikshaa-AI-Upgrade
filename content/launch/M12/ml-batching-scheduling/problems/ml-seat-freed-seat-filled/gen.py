import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "one", "calm")
    m = n if big else rng.randint(1, n)
    b = rng.randint(1, 5)
    top, most = rng.choice([0, m, 5 * m]), rng.choice([3, 12])
    if kind == "wide":
        b = m + rng.randint(0, 3)
    if kind == "full":
        b, top, most = rng.choice([16, 64, 1000]), 200000, 2000
    if kind == "one":
        b, top, most = 1, 1000000, 2000
    if kind == "calm":
        b, top, most = 8, 1000000, 2000
    arrive = sorted(rng.randint(0, top) for _ in range(m))
    need = [rng.randint(1, most) for _ in range(m)]
    if kind == "spike":
        need = [rng.choice([1, 1, 1, 2, 15]) for _ in range(m)]
    if kind == "burst":
        arrive = sorted(rng.choice([0, 4, 5, 20]) for _ in range(m))
    out += ["%d %d" % (m, b), " ".join(map(str, arrive)), " ".join(map(str, need))]
print("\n".join(out))
