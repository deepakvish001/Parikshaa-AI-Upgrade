import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = m if kind == "full" else rng.randint(1, m)
    a, b, c, d = [rng.randint(-20, 20) for _ in range(4)]
    if kind == "line":
        a = b = 0
    if kind == "square":
        a = 0
    if kind == "small":
        a, b, c, d = [rng.randint(-3, 3) for _ in range(4)]
    x = rng.randint(-100, 100) / 10 if kind != "small" else rng.randint(-2, 2)
    if kind == "short":
        steps = [rng.randint(1, 20) for _ in range(k)]
    elif kind == "small":
        steps = [rng.choice([500, 1000, 2000]) for _ in range(k)]
    else:
        steps = [rng.randint(1, 5000) for _ in range(k)]
    out += ["%d %d %d %d %.1f %d" % (a, b, c, d, x, k), " ".join("%.3f" % (s / 1000) for s in steps)]
print("\n".join(out))
