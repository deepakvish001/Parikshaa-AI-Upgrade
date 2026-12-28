import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    power = 2 ** rng.randint(20, 29)
    if kind == "small":
        start = rng.randint(4, 40000) / 4
    elif kind == "power":
        start = power + rng.choice([-1, -0.25, 0, 0.25, 1, 2])
    elif kind == "stuck":
        start = 2 ** rng.randint(24, 29) + rng.randint(0, 100)
    else:
        start = rng.randint(4 * 2 ** 21, 4 * 10 ** 9) / 4
    if kind == "stuck":
        step = rng.randint(1, 12) / 4
    elif kind == "small":
        step = rng.randint(1, 400) / 4
    else:
        step = rng.choice([rng.randint(1, 20), rng.randint(1, 4000)]) / 4
    m = k if kind == "stuck" and k > 1000 else rng.randint(max(1, k // 2), k)
    out.append("%.2f %.2f %d" % (start, step, m))
print("\n".join(out))
