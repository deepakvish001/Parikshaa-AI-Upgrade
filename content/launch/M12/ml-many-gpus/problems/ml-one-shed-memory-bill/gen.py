import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    count = m if full else rng.randint(1, m)
    if kind in ("full", "real"):
        widths = [1, 2, 4, 8, 16, 32, 64]
        d = 64 * rng.randint(4, 312)
        f = 64 * rng.randint(8, 1250)
        L, V, T = rng.randint(4, 200), rng.randint(20000, 500000), rng.randint(100, 8000)
        cap = rng.choice([24, 48, 80, 192]) * 10 ** 9
    else:
        base = rng.choice([1, 2, 4, 6, 12])
        widths = [w for w in range(1, base + 1) if base % w == 0]
        d, f = base * rng.randint(1, 3), base * rng.randint(1, 4)
        L, V, T = rng.randint(1, 4), rng.randint(1, 30), rng.randint(1, 5)
        cap = 1
    plans = [(rng.choice(widths), rng.choice([1, 2, 3, 4, 5, 8, 16]) if cap == 1 else rng.randint(1, 1024), rng.randint(0, 3)) for _ in range(count)]
    if kind == "tie":
        plans = [plans[0]] * count if rng.random() < 0.5 else [(rng.choice(widths), 2, 3) for _ in range(count)]
    if cap == 1:
        P = V * d + L * (4 * d * d + 2 * d * f + 2 * d) + d
        one = 2 * L * T * (5 * d + f)
        cap = rng.randint(1, 4 * P) if kind == "tight" else rng.randint(4 * P, 20 * P + 6 * one)
    out.append("%d %d %d %d %d %d %d" % (L, d, f, V, T, cap, count))
    out += ["%d %d %d" % p for p in plans]
print("\n".join(out))
