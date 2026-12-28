import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind, wide = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    d = wide if kind == "full" else rng.randint(1, wide)
    e = 1 if kind == "line" else rng.randint(1, 5)
    a = [rng.randint(-50, 50) / 10 for _ in range(d)]
    g, h = rng.randint(-50, 50) / 10, rng.randint(-50, 50) / 10
    if kind == "line":
        g = h = 0.0
    if kind == "rise":
        a, g, h = [abs(x) + 1 for x in a], abs(g), 0.0
    if kind == "bowl":
        a, g, h = [0.0] * d, 0.0, rng.choice([-100.0, 3.0, 100.0])
    top = 4 if kind == "coarse" else 10000
    out += ["%d %d %d %.1f %.1f" % (m, d, e, g, h), " ".join("%.1f" % x for x in a)]
    for _ in range(3 * m):
        out.append(" ".join("%.4f" % (rng.randint(0, top) / top) for _ in range(d)))
print("\n".join(out))
