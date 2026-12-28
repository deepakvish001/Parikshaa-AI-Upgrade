import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    least = rng.randint(1, max(1, m // 3))
    if kind == "short":
        least = rng.randint(max(1, m // 3), m // 2 + 1)
    wide = 40 if kind in ("full", "noise") else 2
    cut = rng.randint(0, m)
    one, two = rng.randint(-50, 50), rng.randint(-50, 50)
    if kind in ("noise", "near"):
        two = one + (rng.randint(1, 2) if kind == "near" else 0)
    if kind == "tie":
        x = [rng.choice([-1, 1]) for _ in range(m)]
        if rng.random() < 0.5:
            x = x + x[::-1]
            x = x[:n]
        price = rng.choice([0, 0.5, 1, 2, 4])
    else:
        x = [max(-100, min(100, (one if i < cut else two) + rng.randint(-wide, wide))) for i in range(m)]
        price = rng.choice([0, 3, 10.5, 25, 60])
    if kind == "odd":
        x[-1] = 100
        x[0] = -100
    if kind in ("full", "noise"):
        price = rng.choice([2000, 9000.5, 30000])
    out += ["%d %d %g" % (len(x), least, price), " ".join(map(str, x))]
print("\n".join(out))
