import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    p = rng.randint(1, 4) if kind != "full" else 4
    lr = rng.randint(50, 1000) / 1000
    beta = rng.choice([0.0, 0.5, 0.8, 0.9, 0.95])
    decay = rng.randint(50, 1000) / 1000
    steps = rng.randint(2, 6)
    if kind == "one":
        steps = 1
    if kind in ("long", "full"):
        steps = rng.randint(30, 50)
        lr = rng.randint(10, 100) / 1000
    if kind == "nopull":
        decay = 0.0
    out.append("%d %.3f %.3f %.3f %d" % (p, lr, beta, decay, steps))
    for j in range(p):
        flat = rng.random() < 0.4 if kind != "full" else j % 2 == 1
        if kind == "thin":
            r, c = rng.choice([(1, rng.randint(1, size)), (rng.randint(1, size), 1)])
        elif kind == "full":
            r, c = size, size + 5
        else:
            r, c = rng.randint(1, size), rng.randint(1, size)
        m = c if flat else r * c
        out.append("1 %d" % c if flat else "2 %d %d" % (r, c))
        zero = kind == "still" and rng.random() < 0.7
        out.append(" ".join("%.2f" % (rng.randint(-10000, 10000) / 100) for _ in range(m)))
        out.append(" ".join("%.2f" % (0 if zero else rng.randint(-1000, 1000) / 100) for _ in range(m)))
print("\n".join(out))
