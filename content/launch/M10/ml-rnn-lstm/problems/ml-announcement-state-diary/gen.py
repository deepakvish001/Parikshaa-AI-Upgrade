import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, T, d, k, kind = A
def mat(rows, cols, size):
    return [" ".join("%.4f" % rng.uniform(-size, size) for _ in range(cols)) for _ in range(rows)]


out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, s, b, c = n, T, d, k
    else:
        a, s, b, c = rng.randint(1, n), rng.randint(1, T), rng.randint(1, d), rng.randint(1, k)
    if kind == "short":
        s = 1
    if kind == "one":
        a = 1
    if kind == "pair":
        a, s = max(2, a), max(2, s)
    out.append("%d %d %d %d" % (a, s, b, c))
    if kind == "pulse":
        for _ in range(a):
            out += mat(1, b, 3) + mat(s - 1, b, 0)
    else:
        out += mat(a * s, b, 10 if kind == "loud" else 1.5)
    out += mat(a, c, 1) + mat(b, c, 1.2 / b ** 0.5) + mat(c, c, 1.3 / c ** 0.5) + mat(1, c, 0.5)
print("\n".join(out))
