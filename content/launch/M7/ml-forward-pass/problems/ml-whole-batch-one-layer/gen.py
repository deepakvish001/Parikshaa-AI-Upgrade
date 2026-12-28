import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
top = 100 if kind in ("full", "big") else 5
def row(m):
    if kind == "whole":
        return " ".join(str(rng.randint(-3, 3)) for _ in range(m))
    return " ".join("%.2f" % rng.uniform(-top, top) for _ in range(m))
for _ in range(t):
    if kind == "full":
        a, c, e = n, p, q
    else:
        a, c, e = rng.randint(0, n), rng.randint(1, p), rng.randint(1, q)
    if kind == "alone":
        a = rng.randint(0, 1)
    if kind == "square":
        a = e = c
    out.append("%d %d %d" % (a, c, e))
    out += [row(c) for _ in range(max(a, 1))]
    out += [row(e) for _ in range(c)]
    out.append(row(e))
print("\n".join(out))
