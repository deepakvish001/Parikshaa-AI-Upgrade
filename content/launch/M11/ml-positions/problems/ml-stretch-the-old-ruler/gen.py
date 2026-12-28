import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, nq, nk, d, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    b = B if full else rng.randint(1, B)
    a = nq if full else rng.randint(1, nq)
    c = nk if full else rng.randint(1, nk)
    dd = d if full else 2 * rng.randint(1, d // 2)
    old = rng.choice([512, 2048, 4096]) if full else rng.choice([1, 7, 16, 100, 1000])
    base = 10000 if full else rng.choice([2, 10, 100, 10000, 100000])
    slow = rng.choice([0.25, 1.0, 0.5])
    fast = slow * rng.choice([1.5, 4, 8, 32])
    if kind == "blend":
        slow, fast = 0.01, 1000.0
    out.append("%d %d %d %d %d %d %.3f %.3f" % (b, a, c, dd, old, base, slow, fast))
    for _ in range(b):
        if kind == "short":
            N = rng.randint(1, max(1, old))
        elif full:
            N = old * rng.choice([4, 8, 16])
        else:
            N = rng.randint(1, min(100000, 64 * old))
        out.append(str(N))
        for _ in range(a + c):
            out.append(str(rng.randint(0, N - 1)) + " " + " ".join("%.2f" % rng.uniform(-3, 3) for _ in range(dd)))
print("\n".join(out))
