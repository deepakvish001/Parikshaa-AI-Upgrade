import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        n, d, m, L, N, base, alpha, beta = 400, 32, 4, 4096, 32768, 10000, 1, 32
        if A[0] % 2:
            n, d, m, L, N, base = 250, 64, 2, 8192, 131072, 500000
    elif kind == "real":
        n, d, m, L, base, alpha, beta = 25, 16, 2, rng.choice([512, 2048, 4096]), rng.choice([10000, 500000]), 1, 32
        N = L * rng.choice([2, 4, 16, 32]) + rng.randint(0, 99)
    else:
        n, d, m = rng.randint(1, 6), 2 * rng.randint(1, 4), rng.randint(1, 2)
        L = rng.randint(5, 60)
        N = rng.randint(1, L) if kind == "short" else rng.randint(L + 1, 9 * L)
        base = rng.choice([3, 10, 100])
        alpha = rng.choice([0.2, 0.5, 1])
        beta = alpha + rng.choice([1, 3, 8])
    far = max(N, n + 3)
    pos = sorted(rng.sample(range(far), n))
    size = 30 if kind == "loud" else 1.5
    out += ["%d %d %d %d %d %s %s %s" % (n, d, m, L, N, base, alpha, beta), " ".join(map(str, pos))]
    for width, top in ((d, size), (d, size), (m, 9)):
        for _ in range(n):
            out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(width)))
print("\n".join(out))
