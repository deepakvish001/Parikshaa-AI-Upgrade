import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, judges, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = judges if kind == "full" else rng.randint(1, judges)
    m = n if kind == "full" else rng.randint(1, n)
    one, two = [], []
    for _ in range(a):
        w, b, tie = rng.uniform(0.2, 0.8), rng.uniform(-0.2, 0.2), rng.choice([0, 0.1, 0.4])
        gone = [0, 0]
        if kind != "whole":
            gone = [rng.choice([0, 0.1, 0.5]), rng.choice([0, 0.1, 0.5])]
        if kind == "lost" and rng.random() < 0.5:
            gone[rng.randrange(2)] = 1
        for r, rows in ((0, one), (1, two)):
            p = w + b if r == 0 else 1 - (w - b)
            row = []
            for _ in range(m):
                if rng.random() < gone[r]:
                    row.append(-1)
                elif rng.random() < tie:
                    row.append(0)
                else:
                    row.append(1 if rng.random() < p else 2)
            rows.append(row)
    out.append("%d %d" % (a, m))
    out += [" ".join(map(str, row)) for row in one + two]
print("\n".join(out))
