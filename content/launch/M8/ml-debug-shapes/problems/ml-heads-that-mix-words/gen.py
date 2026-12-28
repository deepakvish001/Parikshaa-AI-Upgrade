import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m, n = rng.randint(1, 3), rng.randint(1, top)
    heads, r = rng.randint(1, 4), rng.randint(1, 4)
    if kind == "full":
        m, n, heads, r = 4, top, 4, 16
    if kind == "one":
        m = 1
    if kind == "many":
        m, heads = rng.randint(2, 4), rng.randint(2, 4)
    if kind == "square":
        heads = n = rng.randint(2, 4)
        m = rng.choice([1, n])
    out.append("%d %d %d %d" % (m, n, heads * r, heads))
    for _ in range(m * n):
        if kind == "count":
            row = [rng.randint(-3, 3) for _ in range(heads * r)]
        else:
            row = [round(rng.uniform(-9, 9), 2) for _ in range(heads * r)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
