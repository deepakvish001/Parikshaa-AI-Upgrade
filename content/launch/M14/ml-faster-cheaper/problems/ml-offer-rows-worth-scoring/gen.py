import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    big = kind in ("long", "flat", "shell")
    nn = n if big else rng.randint(1, n)
    dd = d if big else rng.randint(1, d)
    mm = m if big else rng.randint(1, m)
    k = 10 if big else rng.randint(1, min(nn, 5))
    top = 2 if kind == "tiny" else 99
    items, qs = [], []
    for i in range(nn):
        if kind == "long" or kind == "tail":
            s = min(99, 4 + rng.paretovariate(1.6) * 4)
            row = [int(max(-99, min(99, rng.gauss(0, s)))) for _ in range(dd)]
        elif kind == "flat":
            row = [rng.choice([-1, 1]) * rng.randint(60, 70) for _ in range(dd)]
        elif kind == "shell":
            row = [rng.randint(-9, 9) for _ in range(dd)]
        elif kind == "minus":
            row = [rng.randint(0, 9) for _ in range(dd)]
        else:
            row = [rng.randint(-top, top) for _ in range(dd)]
        items.append(row)
    for j in range(mm):
        if kind == "minus":
            q = [-rng.randint(0, 9) for _ in range(dd)]
        elif kind in ("tail", "tiny") and rng.random() < 0.5:
            q = list(rng.choice(items))
        else:
            q = [rng.randint(-top, top) for _ in range(dd)]
        qs.append(q)
    out.append("%d %d %d %d" % (nn, dd, mm, k))
    out += [" ".join(map(str, r)) for r in items + qs]
print("\n".join(out))
