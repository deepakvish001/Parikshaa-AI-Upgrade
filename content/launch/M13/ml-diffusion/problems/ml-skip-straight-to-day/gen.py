import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, C, H, W, T = rng.choice([(20, 5, 10, 20), (64, 3, 8, 13), (4, 3, 40, 41), (10, 1, 50, 40)]) + (1000,)
        if t > 1:
            N, C, H, W = 8, 3, 13, 8
    else:
        N, C, H, W, T = (rng.randint(1, most) for _ in range(5))
        if kind == "columns":
            W = N
        if kind == "channels":
            C = N
        if kind == "single":
            N = 1
    share, now = [], 1.0
    for _ in range(T):
        now *= 1 - rng.uniform(0, 0.02 if T > 100 else 0.5)
        share.append(now)
    out += ["%d %d %d %d %d" % (N, C, H, W, T), " ".join("%.6f" % s for s in share)]
    out.append(" ".join(str(rng.randint(1, T)) for _ in range(N)))
    size = C * H * W
    out += [" ".join("%.2f" % rng.uniform(-1, 1) for _ in range(size)) for _ in range(N)]
    out += [" ".join("%.2f" % max(-9, min(9, rng.gauss(0, 1))) for _ in range(size)) for _ in range(N)]
print("\n".join(out))
