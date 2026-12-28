import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, d, n, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        v, k, m, l = V, d, n, L
    else:
        v, k, m, l = rng.randint(1, V), rng.randint(1, d), rng.randint(1, n), rng.randint(1, L)
    size = 50 if kind == "big" else 1.5
    out.append("%d %d %d %d" % (v, k, m, l))
    for _ in range(2 * v):
        out.append(" ".join(str(round(rng.uniform(-size, size), 2)) for _ in range(k)))
    table, mask = [], []
    for i in range(m):
        real = rng.randint(0, l)
        if kind == "empty" and rng.random() < 0.5:
            real = 0
        few = max(1, v // 3) if kind == "repeat" else v
        table.append([rng.randint(0, few - 1) for _ in range(real)] + [0] * (l - real))
        mask.append([1] * real + [0] * (l - real))
    out += [" ".join(map(str, r)) for r in table + mask]
    out.append(" ".join(str(rng.randint(0, v - 1)) for _ in range(m)))
print("\n".join(out))
