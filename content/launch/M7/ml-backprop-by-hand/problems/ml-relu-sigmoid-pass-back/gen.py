import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, m) if kind == "full" else (rng.randint(1, n), rng.randint(1, m))
    name = "sigmoid" if kind in ("far", "mid") else "relu" if kind == "zero" else rng.choice(["relu", "sigmoid"])
    out.append("%s %d %d" % (name, a, b))
    for _ in range(a):
        if kind == "zero":
            row = [rng.choice([-1, 0, 0, 1, 2]) for _ in range(b)]
        elif kind == "far":
            row = [rng.choice([-1000, 1000, -720, 720, -30.5, 12.25, 0]) for _ in range(b)]
        elif kind == "mid":
            row = [rng.uniform(-20, 20) for _ in range(b)]
        else:
            row = [rng.gauss(0, 2) for _ in range(b)]
        out.append(" ".join("%.2f" % v for v in row))
    size = 1000000 if kind in ("far", "mid") else 10
    for _ in range(a):
        out.append(" ".join("%.2f" % rng.uniform(-size, size) for _ in range(b)))
print("\n".join(out))
