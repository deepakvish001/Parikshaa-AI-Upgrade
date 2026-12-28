import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "wide")
    m = n if fixed else rng.randint(1, n)
    c = k if fixed else rng.randint(1, k)
    U = []
    for i in range(m):
        row = []
        for j in range(m):
            if fixed:
                v = rng.choice([-1, 1]) * rng.uniform(5, 9) if i == j else rng.uniform(-0.5, 0.5)
                if j < i:
                    v = rng.randint(-9, 9)
                row.append("%.3g" % v)
            elif i == j:
                row.append(str(rng.choice([-1, 1]) * rng.randint(1, 5)) if kind != "half" else rng.choice(["0.5", "-0.25", "2.5"]))
            elif j < i:
                row.append("0" if kind == "clean" else str(rng.randint(-9, 9)))
            else:
                row.append("0" if kind == "lonely" else str(rng.randint(-5, 5)))
        U.append(" ".join(row))
    B = [" ".join("%.2f" % rng.uniform(-100, 100) if fixed else str(rng.randint(-20, 20)) for _ in range(c)) for _ in range(m)]
    out += ["%d %d" % (m, c)] + U + B
print("\n".join(out))
