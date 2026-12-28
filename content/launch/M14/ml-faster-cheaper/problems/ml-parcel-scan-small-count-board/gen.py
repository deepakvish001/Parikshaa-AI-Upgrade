import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
primes = [7, 13, 31, 101, 1009]
out = [str(t)]
for _ in range(t):
    if kind in ("real", "crowd"):
        m, k, r, p = n, q, 5, 2147483647
        w = 2000 if kind == "real" else 40
        pool = [rng.randint(0, 1000000000) for _ in range(6000 if kind == "real" else 900)]
        ids = [pool[min(len(pool) - 1, int(rng.expovariate(1) * len(pool) / 8))] for _ in range(m)]
        asked = [rng.choice(pool) for _ in range(k)]
        top = 100 if kind == "real" else 9
    else:
        m, k = rng.randint(1, n), rng.randint(1, q)
        r, w = rng.randint(1, 4), rng.randint(1, 6)
        p = 2147483647 if kind == "far" else rng.choice(primes)
        high = 1000000000 if kind == "far" else 12
        pool = [rng.randint(0, high) for _ in range(rng.randint(1, 9))]
        ids = [rng.choice(pool) for _ in range(m)]
        asked = [rng.choice(pool) if rng.random() < 0.7 else rng.randint(0, high) for _ in range(k)]
        top = 1 if kind == "ones" else 9
    out.append("%d %d %d %d %d" % (m, k, r, w, p))
    out.append(" ".join(map(str, ids)))
    out.append(" ".join(str(rng.randint(1, top)) for _ in range(m)))
    out.append(" ".join(map(str, asked)))
    out.append(" ".join(str(rng.randint(1, p - 1)) for _ in range(r)))
    out.append(" ".join(str(rng.randint(0, p - 1)) for _ in range(r)))
print("\n".join(out))
