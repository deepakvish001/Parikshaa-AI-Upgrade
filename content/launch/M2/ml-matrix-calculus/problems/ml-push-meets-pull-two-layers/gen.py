import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    N, D, H, M = (n, d, h, m) if kind == "full" else tuple(rng.randint(1, c) for c in (n, d, h, m))
    if kind == "square":
        D = H = M = N
    top = 10000 if kind == "big" else 200
    near = 0.02 if kind == "full" and D > 1000 else 1

    def table(rows, cols, scale=1):
        return [" ".join("%.2f" % (scale * rng.randint(-top, top) / 100) for _ in range(cols)) for _ in range(rows)]
    out.append("%d %d %d %d" % (N, D, H, M))
    out += table(H, D) + table(1, H) + table(M, H) + table(N, D, near) + table(N, D) + table(N, M)
print("\n".join(out))
