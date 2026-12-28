import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, C, H, W, d = rng.choice([(16, 8, 12, 13, 64), (64, 4, 6, 13, 33), (5, 32, 11, 11, 64)])
        if t > 1:
            N, C, H, W, d = 9, 6, 5, 7, 31
        P = 10000
    else:
        N, C, H, W = (rng.randint(1, most) for _ in range(4))
        d, P = rng.randint(2, 9), rng.choice([2, 10, 100, 10000])
        if kind == "odd":
            d = 2 * rng.randint(1, 4) + 1
        if kind == "square":
            C = H = W = N
    out.append("%d %d %d %d %d %d" % (N, C, H, W, d, P))
    out.append(" ".join(str(rng.randint(0, 1000 if rng.random() < 0.6 else 5)) for _ in range(N)))
    out += [" ".join("%.2f" % rng.uniform(-1, 1) for _ in range(2 * C)) for _ in range(d)]
    out += [" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(C * H * W)) for _ in range(N)]
print("\n".join(out))
