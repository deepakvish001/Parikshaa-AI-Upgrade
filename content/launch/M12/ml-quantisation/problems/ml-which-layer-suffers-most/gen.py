import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
PRIMES = [499, 997, 1499, 1999, 2999]
out = [str(t)]
for i in range(t):
    if kind == "full":
        L, rows, b = 8, n, rng.randint(3, 5)
        d = [40] + [rng.randint(50, 64) for _ in range(L - 1)] + [rng.randint(5, 20)]
    else:
        L, rows, b = rng.randint(1, 5), rng.randint(1, n), rng.randint(2, 6)
        d = [rng.randint(1, 5) for _ in range(L + 1)]
    m = rng.randint(0, L)
    out += ["%d %d %d %d" % (L, rows, b, m), " ".join(map(str, d))]
    for _ in range(rows):
        out.append(" ".join("%.3f" % (rng.randint(-2000, 2000) / 1000) for _ in range(d[0])))
    for l in range(L):
        size = d[l] * d[l + 1]
        big = rng.choice(PRIMES)
        w = [rng.randint(-big + 1, big - 1) for _ in range(size)]
        if kind == "spike":
            w = [v // 6 for v in w] if rng.random() < 0.5 else w
        if kind == "full":
            w = [v // 4 for v in w]
        w[rng.randrange(size)] = rng.choice([-1, 1]) * big
        if kind == "exact" and rng.random() < 0.6:
            w = [rng.choice([-1, 0, 1]) * big for _ in range(size)]
        for r in range(d[l]):
            out.append(" ".join("%.3f" % (v / 1000) for v in w[r * d[l + 1]:(r + 1) * d[l + 1]]))
        out.append(" ".join("%.3f" % (rng.randint(-500, 500) / 1000) for _ in range(d[l + 1])))
print("\n".join(out))
