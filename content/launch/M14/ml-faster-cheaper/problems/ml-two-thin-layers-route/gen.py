import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    a = m if full else rng.randint(1, m)
    c = n if full else rng.randint(1, n)
    small = min(a, c)
    eps = rng.choice([1, 5, 10, 20, 30, 45, 60, 80, 95]) / 100
    if kind == "loose":
        eps = rng.choice([30, 40, 50, 60, 70]) / 100
    rank = max(1, small // 12) if full else rng.randint(1, max(1, small // 2))
    noise = {"low": 0, "fullnoise": 800}.get(kind, 100)
    if kind == "fullnoise":
        eps = 0.1
    if kind == "full":
        eps = 0.05
    left = [[rng.randint(-5, 5) for _ in range(rank)] for _ in range(a)]
    right = [[rng.randint(-5, 5) for _ in range(rank)] for _ in range(c)]
    out.append("%d %d %g %d" % (a, c, eps, rng.randint(1, 1000)))
    for i in range(a):
        row = []
        for j in range(c):
            if kind == "loose":
                v = rng.randint(-9000, 9000)
            else:
                v = 1000 * sum(x * y for x, y in zip(left[i], right[j])) // (4 if full else 1)
                v += rng.randint(-noise, noise)
            row.append("%g" % (max(-100000, min(100000, v)) / 1000))
        out.append(" ".join(row))
print("\n".join(out))
