import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, n, C, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b, c = T, n, C
    else:
        a, b, c = rng.randint(1, T), rng.randint(1, n), rng.randint(2, C)
    out.append("%d %d %d" % (a, b, c))
    unit = {"tie": 4, "coarse": 10}.get(kind, 10000)
    for _ in range(a):
        for _ in range(b):
            if kind == "sure":
                top = rng.randrange(c)
                if rng.random() < 0.3:
                    row = [0] * c
                    row[top] = unit
                else:
                    row = [unit // c] * c
                    row[0] += unit - sum(row)
                    move = min(row[top - 1], unit // (4 * c))
                    row[top] += move
                    row[top - 1] -= move
            else:
                cuts = sorted(rng.randint(0, unit) for _ in range(c - 1))
                row = [y - x for x, y in zip([0] + cuts, cuts + [unit])]
            out.append(" ".join("%.4f" % (v / unit) for v in row))
print("\n".join(out))
