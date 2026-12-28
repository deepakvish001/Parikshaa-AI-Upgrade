import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, s = rng.randint(1, 8), rng.randint(1, n)
    m, top = rng.randint(1, s), 3
    if kind == "heads":
        H = rng.randint(9, 40)
    if kind == "loud":
        top = 1000
    if kind == "square":
        m = s
    if kind == "big":
        H, m, s = 7, n // 2, n
    if kind == "long":
        H, m, s = 12, 5, n
    out.append("%d %d %d" % (H, m, s))
    for _ in range(H):
        for i in range(m):
            row = [rng.uniform(-top, top) for _ in range(s)]
            if kind == "future":
                for j in range(s - m + i + 1, s):
                    row[j] = rng.uniform(900, 1000)
            out.append(" ".join("%.2f" % x for x in row))
print("\n".join(out))
