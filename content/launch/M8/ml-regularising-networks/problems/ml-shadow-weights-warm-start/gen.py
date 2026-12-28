import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, laps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    r = n if full else rng.randint(1, n)
    c = k if full else rng.randint(1, k)
    m = laps if full else rng.randint(1, laps)
    decay = rng.choice([0.9, 0.95, 0.99, 0.999, 0.9999])
    if kind == "low":
        decay = rng.randint(0, 60) / 100
    if full:
        decay = 0.9999 if t == 1 else 0.999
    if kind == "short":
        r, m = rng.randint(1, 3), 1
    out.append("%d %d %d %.4f" % (r, c, m, decay))
    base = [rng.randint(-6000, 6000) / 100 for _ in range(c)]
    for _ in range(r):
        if kind == "same":
            out.append(" ".join("%.2f" % b for b in base))
        else:
            out.append(" ".join("%.2f" % (b + rng.randint(-4000, 4000) / 100) for b in base))
print("\n".join(out))
