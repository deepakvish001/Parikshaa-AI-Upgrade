import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, p, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b, c = (m, n, p) if kind == "full" else (rng.randint(1, m), rng.randint(1, n), rng.randint(1, p))
    if kind == "square":
        b = c = a
    top = 100 if kind == "small" else 1000

    def table(rows, cols):
        return [[rng.randint(-top, top) / 100 for _ in range(cols)] for _ in range(rows)]
    P, X, B, C = table(a, b), table(b, c), table(c, c), table(b, a)
    if kind == "even":
        B = [[B[min(i, j)][max(i, j)] for j in range(c)] for i in range(c)]
    out.append("%d %d %d" % (a, b, c))
    for M in (P, X, B, C):
        out += [" ".join("%.2f" % v for v in r) for r in M]
print("\n".join(out))
