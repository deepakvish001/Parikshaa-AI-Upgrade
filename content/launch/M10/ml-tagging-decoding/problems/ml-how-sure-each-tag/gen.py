import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, K, kind = A[0], A[1], A[2], A[3], A[4]
size = {"mix": 3, "big": 500, "real": 10, "low": 500, "full": 10}[kind]
out = [str(t)]


def row(k, lo, hi):
    return " ".join("%.2f" % rng.uniform(lo, hi) for _ in range(k))


for _ in range(t):
    m = T if kind in ("full", "low", "real") else rng.randint(1, T)
    k = K if kind in ("full", "low", "real") else rng.randint(1, K)
    lo, hi = (-500, -400) if kind == "low" else (-size, size)
    out.append("%d %d" % (m, k))
    for _ in range(2 + k + m):
        out.append(row(k, lo, hi))
print("\n".join(out))
