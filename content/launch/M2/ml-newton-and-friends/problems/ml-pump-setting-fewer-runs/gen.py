import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]


def p(c, x):
    return sum(k * x ** i for i, k in enumerate(c))


out = [str(t)]
for _ in range(t):
    how = rng.choice(["rise", "wavy", "even", "far"]) if kind == "mix" else kind
    tol = rng.choice(["0.000001", "0.0001", "0.01", "0.5"])
    limit = rng.choice([2, 3, 4, 5, 6, 9, 15, 40])
    if how == "long":
        tol, limit = "0.000001", rng.randint(20, 40)
    m = rng.randint(1, 5)
    if how in ("rise", "far", "long"):
        c = [round(rng.uniform(-500, 500), 1)] + [round(rng.uniform(0.5, 9), 1) if i % 2 == 1 else 0 for i in range(1, m + 1)]
        w = 3 if how == "rise" else 20
        x0, x1 = round(rng.uniform(-w, w), 1), round(rng.uniform(-w, w), 1)
    elif how == "wavy":
        c = [rng.randint(-9, 9) for _ in range(m)] + [rng.choice([-2, -1, 1, 2])]
        x0, x1 = round(rng.uniform(-3, 3), 1), round(rng.uniform(-3, 3), 1)
    else:
        c = [rng.randint(-30, 30), 0, rng.choice([-2, -1, 1, 3])]
        x1 = rng.randint(0, 5)
        x0 = rng.choice([-x1, rng.randint(-5, 5)])
    if how in ("wavy", "even"):
        limit = min(limit, 11)
    if x0 == x1:
        x0 = x1 - 1
    out += ["%d %s %s %s %d" % (len(c) - 1, x0, x1, tol, limit), " ".join(map(str, c))]
print("\n".join(out))
