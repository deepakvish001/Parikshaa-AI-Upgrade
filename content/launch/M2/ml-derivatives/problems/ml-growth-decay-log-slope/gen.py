import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    x = rng.choice([50, 100, 200, 400]) if kind == "whole" else rng.randint(10, 400)
    if kind == "low":
        x = rng.randint(10, 60)
    out.append("%d %.2f" % (m, x / 100))
    for _ in range(m):
        k = kind if kind in ("exp", "log", "pow") else rng.choice(["exp", "log", "pow"])
        a = rng.randint(-1000, 1000) / 100
        b = rng.randint(1, 1000) / 100 if k == "log" else rng.randint(-200, 200) / 100
        if kind == "whole":
            a = rng.randint(-3, 3)
            b = rng.randint(1, 4) if k == "log" else rng.randint(-2, 2)
        out.append("%s %.2f %.2f" % (k, a, b))
print("\n".join(out))
