import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def column(m, hidden, places):
    if kind == "flat" and rng.random() < 0.4:
        return [rng.choice([0.1, 0.7, 1.1, 5, 33.3])] * m
    size = rng.choice([0.004, 0.01]) if kind == "tiny" else rng.choice([1, 8, 60])
    base = rng.choice([0, 3, 40, 2500])
    pull = rng.uniform(-2, 2)
    col = [round(base + size * (pull * h + rng.gauss(0, 1)), places) for h in hidden]
    return col if max(col) - min(col) >= 0.0011 else [base] * m


out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(2, n)
    b, c = (p, q) if kind == "full" else (rng.randint(1, p), rng.randint(1, q))
    hidden = [rng.gauss(0, 1) for _ in range(a)]
    out.append("%d %d %d" % (a, b, c))
    places = 1 if kind == "full" else 6 if kind == "tiny" else 2
    for wide in (b, c):
        cols = [column(a, hidden, places) for _ in range(wide)]
        out += [" ".join("%.*f" % (places, v) for v in row) for row in zip(*cols)]
print("\n".join(out))
