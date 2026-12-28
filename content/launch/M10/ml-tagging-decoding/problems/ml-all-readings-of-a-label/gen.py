import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, T, K, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "twins")
    m = T if fixed else rng.randint(1, T)
    k = K if fixed else rng.randint(2, K)
    n = L if fixed else rng.randint(0, min(L, m + 1))
    label = [rng.randint(1, k - 1) for _ in range(n)]
    if kind in ("twins", "same") and n:
        label = [label[0]] * n
    if kind == "tight":
        n = (m + 1) // 2
        label = [1] * n
    out.append(" ".join(map(str, [m, k, n] + label)))
    for _ in range(m):
        w = [math.exp(rng.gauss(0, 1.5)) for _ in range(k)]
        s = sum(w)
        out.append(" ".join("%.4f" % min(0.0, max(-50.0, math.log(x / s))) for x in w))
print("\n".join(out))
