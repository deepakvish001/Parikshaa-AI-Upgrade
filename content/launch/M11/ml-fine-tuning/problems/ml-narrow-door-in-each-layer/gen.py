import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, L, k, n, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def table(rows, columns, wide):
    for _ in range(rows):
        out.append(" ".join("%.3f" % (rng.uniform(-wide, wide) + 0.0) for _ in range(columns)))


for _ in range(t):
    full = kind in ("full", "deep")
    e = d if full else rng.randint(1, d)
    deep = L if full else rng.randint(1, L)
    m = n if full else rng.randint(1, n)
    out.append("%d %d %d" % (e, deep, m))
    wide = 2.2 / e ** 0.5
    for l in range(deep):
        q = k if kind == "full" else rng.randint(1, k)
        out.append(str(q))
        table(e, e, wide)
        table(1, e, 1.0)
        table(q, e, 1.5 / e ** 0.5)
        shut = kind == "shut" or (kind == "half" and l == deep - 1)
        table(e, q, 0.0 if shut else 1.0 / q ** 0.5)
    table(m, e, 3.0)
print("\n".join(out))
