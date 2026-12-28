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
    if kind == "one":
        a = 1
    if kind == "short":
        s = 1
    out.append("%d %d %d %d" % (a, s, b, c))
    out += mat(a * s, b, 20 if kind == "loud" else 1.5)
    out += mat(a, c, 1) + mat(a, c, 3)
    out += mat(b, 4 * c, 1.8 / b ** 0.5) + mat(c, 4 * c, 2 / c ** 0.5)
    lift = 4 if kind == "keep" else 0
    out.append(" ".join("%.4f" % (rng.uniform(-1, 1) + (lift if j < 2 * c else 0)) for j in range(4 * c)))
print("\n".join(out))
