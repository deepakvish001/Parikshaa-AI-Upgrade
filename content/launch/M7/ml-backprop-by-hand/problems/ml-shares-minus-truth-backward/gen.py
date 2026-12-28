import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, k))
    out.append("%d %d %s" % (a, b, rng.choice(["sum", "mean"])))
    size = {"far": 10000, "mid": 40}.get(kind, 3)
    base = rng.choice([-9000, 0, 9000]) if kind == "shift" else 0
    for _ in range(a):
        if kind == "tie":
            row = [rng.choice([0, 0, 1]) for _ in range(b)]
        else:
            row = [base + rng.uniform(-size, size) for _ in range(b)]
        out.append(" ".join("%.2f" % v for v in row))
    out.append(" ".join(str(rng.randrange(b)) for _ in range(a)))
print("\n".join(out))
