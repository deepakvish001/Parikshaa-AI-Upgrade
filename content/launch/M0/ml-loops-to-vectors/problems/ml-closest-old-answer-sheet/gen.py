import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "wide")
    a = n if fixed else rng.randint(1, n)
    b = m if fixed else rng.randint(1, m)
    c = d if fixed else rng.randint(1, d)
    top = {"tie": 2, "big": 1000, "full": 9, "wide": 30}.get(kind, 20)
    old = [[rng.randint(0, top) for _ in range(c)] for _ in range(b)]
    new = [[rng.randint(0, top) for _ in range(c)] for _ in range(a)]
    if kind == "copy":
        new = [list(rng.choice(old)) for _ in range(a)]
        for row in new:
            if rng.random() < 0.5:
                row[rng.randrange(c)] = rng.randint(0, top)
    if kind == "big":
        old = [[max(0, 1000 - rng.randint(0, 3)) for _ in range(c)] for _ in range(b)]
        new = [[max(0, 1000 - rng.randint(0, 3)) for _ in range(c)] for _ in range(a)]
    out.append("%d %d %d" % (a, b, c))
    out += [" ".join(map(str, row)) for row in new + old]
print("\n".join(out))
