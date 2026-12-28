import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "snake", "dust")
    a, b = (r, c) if full else (rng.randint(1, r), rng.randint(1, c))
    level = rng.randint(60, 200)
    if kind == "snake":
        grid = [[200 if i % 2 == 0 or j == (b - 1 if i % 4 == 1 else 0) else 10 for j in range(b)] for i in range(a)]
        level = 150
    else:
        share = {"full": 0.38, "dust": 0.2, "sparse": 0.25, "dense": 0.6, "none": 0.0}.get(kind, 0.4)
        grid = []
        for _ in range(a):
            grid.append([rng.choice([level, rng.randint(level, 255)]) if rng.random() < share else rng.choice([level - 1, rng.randint(0, level - 1)]) for _ in range(b)])
    if kind == "sides":
        grid = [[v if j in (0, b - 1) else 0 for j, v in enumerate(row)] for row in grid]
    out.append("%d %d %d" % (a, b, level))
    out += [" ".join(map(str, row)) for row in grid]
print("\n".join(out))
