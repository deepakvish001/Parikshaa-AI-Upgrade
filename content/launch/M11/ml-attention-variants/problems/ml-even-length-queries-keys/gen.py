import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, H, s, p = n, n, 8, 6, 2
    else:
        a, b, H, s, p = rng.randint(1, n), rng.randint(1, n), rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 3)
    if kind == "single":
        H = 1
    eps = rng.choice([0.001, 0.01, 0.1, 0.5, 1.0])
    top = 1000 if kind == "sharp" else 12
    out.append("%d %d %d %d %d %.3f" % (a, b, H, s, p, eps))
    out.append(" ".join("%.2f" % rng.uniform(0, top) for _ in range(H)))
    for rows, size in ((a, s), (b, s)):
        for _ in range(rows):
            row = []
            gone = kind == "zero" and rng.random() < 0.3
            for _ in range(H):
                high = rng.choice([0.3, 1, 5, 100]) if kind != "full" else 3
                if gone or (kind == "zero" and rng.random() < 0.3):
                    high = 0
                row += ["%.2f" % (rng.uniform(-high, high) if high else 0) for _ in range(size)]
            out.append(" ".join(row))
    for _ in range(b):
        out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(H * p)))
print("\n".join(out))
