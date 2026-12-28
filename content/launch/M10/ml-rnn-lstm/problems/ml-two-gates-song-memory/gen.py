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
    for _ in range(a * s):
        loud = kind == "loud" and rng.random() < 0.3
        out += mat(1, b, 1000 if loud else 1.5)
    out += mat(a, c, 1) + mat(3 * b, c, 1.8 / b ** 0.5) + mat(3 * c, c, 2 / c ** 0.5) + mat(3, c, 1)
print("\n".join(out))
