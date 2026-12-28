import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, d, m, kind = A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def row(size, spread):
    return " ".join("%.4f" % rng.gauss(0, spread) for _ in range(size))


for _ in range(t):
    if kind == "full":
        N, D, M = n, d, m
    else:
        N, D, M = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
    if kind == "single":
        N = 1
    top = 2000000 if kind == "wide" else 80000
    levels = sorted(rng.sample(range(100, top // 10), M + 1), reverse=True)
    zero = kind != "open" and (kind in ("full", "wide", "zero") or rng.random() < 0.6)
    if zero:
        levels[-1] = 0
    out.append("%d %d %d" % (N, D, M))
    out.append(" ".join("%.4f" % (v / 10000) for v in levels))
    out += [row(D, 3) for _ in range(N)]
    out += [row(D, 0.8 / D ** 0.5) for _ in range(D)]
    out += [row(D, 0.3), row(D, 0.2)]
    out += [row(D, 1) for _ in range(M * N)]
print("\n".join(out))
