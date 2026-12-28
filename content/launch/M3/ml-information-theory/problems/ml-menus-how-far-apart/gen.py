import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    r, c = (n, k) if kind in ("full", "sparse") else (rng.randint(1, n), rng.randint(1, k))
    rows = []
    for i in range(r):
        if kind == "copies" and rows and rng.random() < 0.5:
            f = rng.randint(1, 9)
            row = [x * f for x in rng.choice(rows)]
        elif kind == "near" and rows:
            row = [max(0, x + rng.randint(-2, 2)) for x in rows[0]]
        elif kind == "near":
            row = [rng.randint(500, 900) for _ in range(c)]
        elif kind == "busy":
            f = rng.choice([1, 100, 10000])
            row = [rng.randint(0, 9) * f for _ in range(c)]
        elif kind in ("sparse", "holes"):
            row = [rng.randint(1, 50) if rng.random() < 0.25 else 0 for _ in range(c)]
        elif kind == "full":
            row = [rng.randint(0, 999) for _ in range(c)]
        else:
            row = [rng.randint(0, 5) for _ in range(c)]
        if sum(row) == 0:
            row[rng.randrange(c)] = rng.randint(1, 9)
        rows.append(row)
    out.append("%d %d" % (r, c))
    out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
