import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m, k = rng.randint(1, size), rng.randint(1, size)
    if kind in ("square", "even", "near"):
        m = k = rng.randint(2, size)
    if kind == "full":
        m = k = size
    if kind == "wide":
        m, k = rng.randint(1, 3), size
    if kind == "tall":
        m, k = size, rng.randint(1, 3)
    top = rng.choice([1, 9, 999])
    b = [[rng.randint(0, top) for _ in range(k)] for _ in range(m)]
    if kind in ("even", "near", "full"):
        for i in range(m):
            for j in range(i):
                b[i][j] = b[j][i]
        if kind == "near" and rng.random() < 0.8:
            i, j = rng.sample(range(m), 2)
            b[i][j] = b[i][j] + 1 if b[i][j] < 999 else 0
    if kind == "flat":
        v = rng.randint(0, 9)
        b = [[v] * k for _ in range(m)]
    out.append("%d %d" % (m, k))
    out += [" ".join(map(str, row)) for row in b]
print("\n".join(out))
