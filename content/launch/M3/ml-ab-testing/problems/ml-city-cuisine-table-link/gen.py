import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    p, q = (r, c) if kind in ("full", "tworow") else (rng.randint(1, r), rng.randint(1, c))
    top = 10000 if kind == "full" else rng.choice([2, 5, 30]) if kind != "tworow" else 300
    u = [rng.uniform(0.2, 1) for _ in range(p)]
    v = [rng.uniform(0.2, 1) for _ in range(q)]
    if kind == "holes":
        u = [x if rng.random() < 0.7 else 0 for x in u]
        v = [x if rng.random() < 0.7 else 0 for x in v]
    rows = [[min(top, int(top * x * y * rng.uniform(0.5, 1.2) + (0.5 if x * y else 0))) for y in v] for x in u]
    if kind == "less":
        rows = [[top] * q for _ in range(p)]
        rows[rng.randrange(p)][rng.randrange(q)] = 0
    if sum(map(sum, rows)) == 0:
        rows[rng.randrange(p)][rng.randrange(q)] = 1
    out.append("%d %d" % (p, q))
    out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
