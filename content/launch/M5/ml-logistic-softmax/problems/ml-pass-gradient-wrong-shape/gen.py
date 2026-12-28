import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, c = n, d
    else:
        a, c = rng.randint(2, n), rng.randint(1, d)
        if a == c:
            a += 1
    lam = 0 if kind == "free" else rng.choice([0.01, 0.1, 0.5, 1, 2.5])
    size = {"far": 60, "full": 0.6}.get(kind, 1.5)
    w = [rng.gauss(0, size) for _ in range(c + 1)]
    if kind == "zero":
        w = [0.0] * (c + 1)
    out.append("%d %d %.2f" % (a, c, lam))
    out.append(" ".join("%.3f" % (round(max(-100, min(100, v)), 3) + 0.0) for v in w))
    share = rng.choice([0.3, 0.5, 0.7])
    for i in range(a):
        x = [rng.gauss(0, 20 if kind == "far" else 1.5) for _ in range(c)]
        y = int(rng.random() < share)
        if kind == "same":
            y = seed % 2
        if kind == "sorted":
            y = int(i * 2 < a)
            x[0] = 3.0 * y + rng.random()
        out.append(" ".join("%.3f" % (round(max(-100, min(100, v)), 3) + 0.0) for v in x) + " %d" % y)
print("\n".join(out))
