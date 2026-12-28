import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    span = 6000 if kind == "full" else rng.choice([300, 800, 6000])
    a, b = sorted((rng.randint(-span, span), rng.randint(-span, span)))
    if kind == "same":
        b = a
    if kind == "outside":
        a, b = a // 4, a // 4 + rng.randint(0, 50)
    lo, hi = a / 100, b / 100
    row = []
    for _ in range(m):
        if kind == "whole":
            row.append(str(rng.randint(-(span // 100), span // 100)))
        elif kind in ("line", "same") and rng.random() < 0.5:
            row.append("%.2f" % rng.choice([lo, hi]))
        else:
            row.append("%.2f" % (rng.randint(-span, span) / 100))
    out += ["%d %.2f %.2f" % (m, lo, hi), " ".join(row)]
print("\n".join(out))
