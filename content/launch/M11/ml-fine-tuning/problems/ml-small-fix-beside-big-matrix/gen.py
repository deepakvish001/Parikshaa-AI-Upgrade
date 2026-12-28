import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, r, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def show(rows, form):
    for row in rows:
        out.append(" ".join(form % x for x in row))


for _ in range(t):
    full = kind.startswith("full")
    o = d if full else rng.randint(1, d)
    i = max(1, d - 7) if full else rng.randint(1, d)
    k = r if full else rng.randint(1, r)
    m = n if full else rng.randint(1, n)
    a = [[rng.randint(-5, 5) for _ in range(i)] for _ in range(k)]
    b = [[rng.randint(-5, 5) for _ in range(k)] for _ in range(o)]
    if kind in ("depend", "fulldepend"):
        for q in range(k // 2, k):
            a[q] = list(a[0]) if q % 2 else [0] * i
    if kind in ("meet", "fullmeet"):
        for q in range(k):
            if q % 2:
                a[q] = [0] * i
            elif q % 4 == 0:
                for row in b:
                    row[q] = 0
    if kind == "zero":
        b = [[0] * k for _ in range(o)]
    alpha = 64 if kind == "full" else rng.randint(1, 16)
    out.append("%d %d %d %d %d" % (o, i, k, m, alpha))
    show([[rng.uniform(-10, 10) for _ in range(i)] for _ in range(o)], "%.2f")
    show(a, "%d")
    show(b, "%d")
    show([[rng.uniform(-10, 10) for _ in range(i)] for _ in range(m)], "%.2f")
print("\n".join(out))
