import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    a = rng.randint(-1000, 900) / 10
    b = min(100.0, a + rng.randint(1, 80 if kind != "wide" else 1000) / 10)
    p, q, r, w = [rng.randint(-100, 100) / 10 for _ in range(4)]
    if kind == "flat":
        q = r = 0.0
    if kind == "wave":
        q, r, w = 0.0, rng.randint(50, 100) * 1.0, rng.randint(1, 30) / 10
    if kind == "few":
        m = 2
    u = [rng.randrange(1000000) / 1000000 for _ in range(m)]
    if kind == "same":
        u = [u[0]] * (m - 1) + [u[-1]]
    out += ["%d %.1f %.1f" % (m, a, b), "%.1f %.1f %.1f %.1f" % (p, q, r, w), " ".join("%.6f" % x for x in u)]
print("\n".join(out))
