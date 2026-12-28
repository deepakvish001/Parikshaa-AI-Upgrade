import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
f = lambda lo, hi: "%.3f" % rng.uniform(lo, hi)
for _ in range(t):
    rows = n if kind in ("full", "exact") else rng.randint(1 if kind == "mix" else 3, n)
    lr = rng.choice(["0.1", "0.08", "0.05", "0.02"]) if kind != "full" else "0.05"
    x = [f(-3, 3) for _ in range(rows)]
    y = [f(-20, 20) for _ in range(rows)]
    if kind == "flat":
        x = [rng.choice(["0", "1", "-1"])] * rows
    if kind == "twins":
        x = [rng.choice(x[:2]) for _ in range(rows)]
        y = [rng.choice(y[:2]) for _ in range(rows)]
    if kind == "clean":
        s, c = rng.randint(-3, 3), rng.randint(-5, 5)
        x = [str(rng.randint(-3, 3)) for _ in range(rows)]
        y = [str(s * int(z) + c) for z in x]
    out.append("%d %s %s %s %s" % (rows, f(-10, 10), f(-10, 10), lr, f(1, 3) if kind == "exact" else f(-3, 3)))
    out += [" ".join(x), " ".join(y)]
print("\n".join(out))
