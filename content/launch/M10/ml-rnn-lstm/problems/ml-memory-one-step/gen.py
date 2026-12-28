import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A
def mat(rows, cols, size):
    return [" ".join("%.4f" % rng.uniform(-size, size) for _ in range(cols)) for _ in range(rows)]


out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c = n, d, k
    else:
        a, b, c = rng.randint(1, n), rng.randint(1, d), rng.randint(1, k)
    if kind == "tall":
        c = 1
    if kind == "one":
        a = 1
    size = 100 if kind == "huge" else 1 if kind == "full" else 1.5
    out.append("%d %d %d" % (a, b, c))
    out += mat(a, b, size) + mat(a, c, 0 if kind == "fresh" else 1)
    out += mat(b, c, 1.5 / b ** 0.5) + mat(c, c, 1.5 / c ** 0.5) + mat(1, c, 0.8)
print("\n".join(out))
