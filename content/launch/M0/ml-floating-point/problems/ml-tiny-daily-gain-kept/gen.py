import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        n, d = 3, size
    elif kind == "tall":
        n, d = size, 3
    else:
        n, d = rng.randint(1, size), rng.randint(1, size)
    out.append("%d %d" % (n, d))
    for _ in range(n):
        sign = rng.choice([1, 1, -1])
        if kind == "loss":
            sign = -1
        power = rng.choice([-15, -12, -12, -10, -8, -5, -3, -1])
        if kind in ("tiny", "wide", "tall"):
            power = rng.randint(-14, -9)
        if kind == "middle":
            power = rng.randint(-6, -4)
        row = []
        for _ in range(d):
            low = power
            if kind == "mixed":
                low = rng.randint(-15, -1)
            v = rng.uniform(1, 4.9) * 10.0 ** low
            row.append("0" if kind != "wide" and rng.random() < 0.1 else "%.6e" % (sign * v))
        out.append(" ".join(row))
print("\n".join(out))
