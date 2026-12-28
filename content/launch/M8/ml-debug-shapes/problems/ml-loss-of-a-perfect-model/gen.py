import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for c in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = rng.randint(1, 6 if kind != "perfect" else 3)
    top = 9 if kind != "wide" else 100
    b = rng.randint(-10, 10)
    x = [[rng.randint(-top, top) if kind == "perfect" else round(rng.uniform(-top, top), 2) for _ in range(k)] for _ in range(m)]
    w = [rng.randint(-3, 3) if kind == "perfect" else round(rng.uniform(-3, 3), 2) for _ in range(k)]
    y = [sum(p * q for p, q in zip(row, w)) + b for row in x]
    if kind != "perfect":
        y = [v + rng.gauss(0, 4) for v in y]
    if kind == "flat" and c % 2 == 0:
        y = [y[0]] * m
    if kind == "wide":
        y = [rng.uniform(-100, 100) for _ in y]
    y = [round(max(-100, min(100, v)), 2) for v in y]
    out.append("%d %d %d" % (m, k, b))
    out += [" ".join(map(str, row)) for row in x]
    out += [" ".join(map(str, w)), " ".join(map(str, y))]
print("\n".join(out))
