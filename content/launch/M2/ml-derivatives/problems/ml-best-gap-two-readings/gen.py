import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]


def size(low, high):
    # spread over many sizes, not only large ones
    return low * (high / low) ** rng.random()


out = [str(n)]
for _ in range(n):
    eps, m2, m3 = size(0.001, 100), size(0.01, 1000), size(0.01, 1000)
    lo, hi = 0.01, 100.0
    if kind != "free":
        lo = size(0.01, 20)
        hi = min(100.0, lo * size(1.0001, 50))
    if kind == "zero":
        if rng.random() < 0.4:
            eps = 0
        if rng.random() < 0.4:
            m2 = 0
        if rng.random() < 0.4:
            m3 = 0
    if kind == "same":
        hi = lo
    lo = "%.4f" % lo
    hi = "%.4f" % hi
    if float(hi) < float(lo):
        hi = lo
    out.append("%.4f %.4f %.4f %s %s" % (eps, m2, m3, lo, hi))
print("\n".join(out))
