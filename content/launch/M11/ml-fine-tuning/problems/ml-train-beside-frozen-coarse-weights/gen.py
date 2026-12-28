import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, k0, kind = A[0], A[1], A[2], A[3], A[4]
TABLE = [-100, -70, -52, -39, -28, -18, -9, 0, 8, 16, 25, 34, 44, 56, 73, 100]
EVEN = [-100, -85, -70, -55, -40, -25, -10, 0, 10, 20, 30, 40, 50, 60, 80, 100]
out = [str(t)]


def rows(a, b, wide):
    for _ in range(a):
        out.append(" ".join("%.2f" % (rng.randint(-wide, wide) / 100) for _ in range(b)))


for _ in range(t):
    full = kind in ("full", "outlier")
    m, n = (big, big - 7) if full else (rng.randint(1, big), rng.randint(1, big))
    k = k0 if full else rng.randint(1, k0)
    r = 8 if full else rng.randint(1, 3)
    block = rng.randint(1, m * n) if not full else 64
    alpha = 8 if full else rng.choice([1, 2, 3, 4])
    lr = rng.choice([5, 10, 20, 50]) / 1000
    out.append("%d %d %d %d %d %d %.3f" % (m, n, r, k, block, alpha, lr))
    if kind == "table":
        inner = sorted(rng.sample(range(-9999, 10000), 14))
        level = [-10000] + inner + [10000]
        out.append(" ".join("%.4f" % (v / 10000) for v in level))
    else:
        out.append(" ".join("%.4f" % (v / 100) for v in (EVEN if kind == "tie" else TABLE)))
    if kind == "tie":
        for _ in range(m):
            out.append(" ".join("%.2f" % (rng.choice([-1, 1]) * rng.choice([1.0, 0.05, 0.15, 0.25, 0.35, 0.45, 0.7])) for _ in range(n)))
    elif kind in ("outlier", "holes"):
        for _ in range(m):
            if kind == "holes" and rng.random() < 0.5:
                out.append(" ".join(["0.00"] * n))
            else:
                out.append(" ".join("%.2f" % (rng.randint(-1000, 1000) / 100 if rng.random() < 0.02 else rng.randint(-60, 60) / 100) for _ in range(n)))
    else:
        rows(m, n, 200)
    small = 20 if full else 100
    rows(r, n, small)
    rows(m, r, 0 if kind == "holes" else small)
    rows(k, n, 100)
    rows(k, m, 300)
print("\n".join(out))
