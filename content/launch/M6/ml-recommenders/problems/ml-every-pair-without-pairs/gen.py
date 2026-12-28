import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("wide", "tall")
    a = m if big else rng.randint(1, m)
    b = n if big else rng.randint(1, n)
    c = k if big else rng.randint(1, k)
    size = 0.3 if big else 1.0
    rate = rng.choice([0.01, 0.05, 0.1]) if kind != "still" else 0
    reg = rng.choice([0, 0.01, 0.2, 1]) if kind != "still" else 0.5
    out.append("%d %d %d %s %s" % (a, b, c, rate, reg))
    for _ in range(a):
        if kind == "flags":
            x = ["%d" % rng.randint(0, 1) for _ in range(b)]
        elif kind == "rare":
            x = ["%.1f" % rng.uniform(-3, 3) if rng.random() < 0.3 else "0" for _ in range(b)]
        else:
            x = ["%.2f" % rng.uniform(-size, 2 * size) for _ in range(b)]
        out.append(" ".join(x + ["%.2f" % rng.uniform(-5, 9)]))
    out.append(" ".join("%.2f" % rng.uniform(-1, 1) for _ in range(b + 1)))
    out += [" ".join("%.2f" % rng.uniform(-size, size) for _ in range(c)) for _ in range(b)]
print("\n".join(out))
