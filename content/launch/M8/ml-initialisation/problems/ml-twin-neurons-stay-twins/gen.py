import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, N, H, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def two(lo, hi):
    return "%.2f" % (rng.randint(int(lo * 100), int(hi * 100)) / 100)


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "lopsided")
    n = N if full else rng.randint(1, N)
    d = rng.randint(2, 4) if full else rng.randint(1, 4)
    h = H if full else rng.randint(1, H)
    k = 12 if full else rng.randint(1, min(12, h))
    s = steps if full else rng.randint(0, steps)
    rate = "%.2f" % max(0.01, h * rng.uniform(0.02, 0.1))
    out.append("%d %d %d %s %d" % (n, d, h, rate, s))
    truth = [rng.uniform(-2, 2) for _ in range(d)]
    for _ in range(n):
        x = [two(-1, 1) for _ in range(d)]
        v = 1.5 * sum(p * float(q) for p, q in zip(truth, x)) + rng.gauss(0, 0.3)
        out.append(" ".join(x + ["%.2f" % (round(max(-4, min(4, v)), 2) + 0.0)]))
    starts = [[two(-2, 2) for _ in range(d + 1)] for _ in range(k)]
    if kind == "samein":
        starts = [[two(-2, 2)] + starts[i % max(1, k // 2)][1:] for i in range(k)]
    if kind == "allone":
        starts = starts[:1]
    tilt = [1000 if i == 0 else 1 for i in range(len(starts))] if kind == "lopsided" else [rng.randint(1, 9) for _ in starts]
    for i in range(h):
        pick = starts[i] if i < len(starts) and full else rng.choices(starts, tilt)[0]
        out.append(" ".join(pick))
print("\n".join(out))
