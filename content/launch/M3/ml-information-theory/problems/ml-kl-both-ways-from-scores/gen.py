import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def f(x):
    return ("%.3f" % x).rstrip("0").rstrip(".")


for _ in range(t):
    a = n if kind in ("full", "far") else rng.randint(1, n)
    b = k if kind in ("full", "far") else rng.randint(1, k)
    rows = []
    for _ in range(2 * a):
        if kind == "far":
            base, wide = rng.choice([-90000, 0, 90000]), rng.choice([1, 50, 5000])
        elif kind == "shift":
            base, wide = rng.choice([-2000, 0, 2000]), 2
        elif kind == "wide":
            base, wide = 0, 1500
        else:
            base, wide = 0, 3
        rows.append([max(-100000, min(100000, base + rng.uniform(-wide, wide))) for _ in range(b)])
    if kind == "near":
        for i in range(a):
            rows[a + i] = [x + rng.choice([0, 0, 0.5]) for x in rows[i]]
    if kind == "whole":
        rows = [[round(x) for x in r] for r in rows]
    out.append("%d %d" % (a, b))
    out += [" ".join(f(x) for x in r) for r in rows]
print("\n".join(out))
