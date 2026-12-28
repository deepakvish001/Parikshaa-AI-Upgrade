import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, days, n, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    T = days if full else rng.randint(1, days)
    N, D = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    shift = rng.choice([0.0, 0.008, 0.1]) if kind == "ends" else round(rng.uniform(0, 0.05), 3)
    top = round(rng.uniform(0.05, 0.4), 3) if kind == "cut" else 0.999 if full else rng.choice([0.999, 0.9, 0.5])
    cap = rng.choice([0.1, 100.0]) if kind == "ends" else round(rng.uniform(0.3, 8), 2)
    out.append("%d %.3f %.3f %.2f %d %d %d" % (T, shift, top, cap, rng.randint(0, 2), N, D))
    if kind == "last":
        pick = [rng.randint(max(1, T - 1), T) for _ in range(N)]
    else:
        pick = [rng.randint(1, T) for _ in range(N)]
    out.append(" ".join(map(str, pick)))
    for _ in range(2 * N):
        out.append(" ".join("%.2f" % max(-10, min(10, rng.gauss(0, 2))) for _ in range(D)))
print("\n".join(out))
