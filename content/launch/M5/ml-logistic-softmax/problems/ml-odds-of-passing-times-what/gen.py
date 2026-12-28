import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, b = n, d
    else:
        a, b = rng.randint(1, n), rng.randint(1, d)
        if a == b:
            b = b + 1 if b < 40 else b - 1
    w = [round(rng.uniform(-3, 3) if kind != "small" else rng.uniform(-0.5, 0.5), 2) for _ in range(b)]
    if kind == "zero":
        w = [x if rng.random() < 0.5 else 0.0 for x in w]
    p, rows = [], []
    for _ in range(a):
        if kind == "sure":
            p.append(rng.choice([0.0, 1.0, 0.0001, 0.9999, 0.5]))
        else:
            p.append(round(rng.uniform(0.01, 0.99), 4))
        reach = 40.0 if kind == "wide" else 4.0
        row = [round(rng.uniform(-reach, reach), 2) for _ in range(b)]
        while abs(sum(x * y for x, y in zip(w, row))) > 11.99:
            row = [round(x * 0.6, 2) for x in row]
        rows.append(row)
    out.append("%d %d" % (a, b))
    out.append(" ".join("%.2f" % (x + 0.0) for x in w))
    out.append(" ".join("%.4f" % x for x in p))
    out += [" ".join("%.2f" % (x + 0.0) for x in row) for row in rows]
print("\n".join(out))
