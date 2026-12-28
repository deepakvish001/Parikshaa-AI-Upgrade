import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = k if kind in ("full", "huge") else rng.randint(1, k)
    top = {"tiny": 2, "mix": 30, "sparse": 3, "column": 9}.get(kind, 1000000)
    table = []
    for i in range(n):
        row = []
        for j in range(n):
            v = rng.randint(0, top)
            if kind == "huge":
                v = rng.randint(900000, 1000000)
                if j == 0 or i == j:
                    v = 1000000
            if kind == "full" and i != j:
                v //= rng.choice([1, 5, 50, 1000])
            if kind == "sparse" and rng.random() < 0.7:
                v = 0
            if kind == "column" and j != n // 2:
                v = 0
            row.append(v)
        table.append(row)
    if sum(map(sum, table)) == 0:
        table[-1][0] = 1
    out.append(str(n))
    out += [" ".join(map(str, row)) for row in table]
print("\n".join(out))
