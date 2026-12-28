import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, q, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        nn, dd, qq, kk = n, d, q, k
    else:
        nn, dd, qq = rng.randint(1, n), rng.randint(1, d), rng.randint(1, q)
        kk = rng.randint(1, min(nn, k))
    top = 2 if kind in ("tiny", "zero") else 99 if kind in ("full", "wide") else 9
    rows = []
    for i in range(nn + qq):
        row = [rng.randint(-top, top) for _ in range(dd)]
        if kind == "zero" and rng.random() < 0.4:
            row = [0] * dd
        if kind == "scaled" and i and i < nn and rng.random() < 0.6:
            f = rng.randint(1, 9)
            base = [max(-9, min(9, x)) for x in rows[rng.randrange(i)]]
            row = [x * f for x in base]
        if kind == "minus":
            row = [-abs(x) for x in row] if i >= nn else [abs(x) for x in row]
        rows.append(row)
    out.append("%d %d %d %d" % (nn, dd, qq, kk))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
