import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "whole":
        a = rng.randint(-10, 10) * 1000
        b = a + rng.randint(1, 12) * 1000
    elif kind == "narrow":
        a = rng.randint(-1000000, 999000)
        b = a + rng.randint(1, 900)
    else:
        a, b = sorted(rng.sample(range(-1000000, 1000001), 2))
    x = []
    for _ in range(m):
        r = rng.random()
        if kind == "ends" and r < 0.6:
            v = rng.choice([a, b, a - 1, b + 1, a + 1, b - 1])
        elif kind == "whole":
            v = rng.randint(-14, 26) * 1000
        elif r < 0.6:
            v = rng.randint(a, b)
        elif kind == "narrow":
            v = rng.randint(a - 500, b + 500)
        else:
            v = rng.randint(-2000000, 2000000)
        x.append(v)
    out += ["%d %.3f %.3f" % (m, a / 1000, b / 1000), " ".join("%.3f" % (v / 1000) for v in x)]
print("\n".join(out))
