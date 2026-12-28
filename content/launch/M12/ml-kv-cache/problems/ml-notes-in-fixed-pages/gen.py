import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, e, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = e if kind in ("full", "forks") else rng.randint(1, e)
    P, B, ids, top = rng.randint(2, 12), rng.randint(1, 5), rng.randint(2, 7), 9
    if kind == "tight":
        P = rng.randint(2, 5)
    if kind == "roomy":
        P, B = 60, rng.randint(3, 6)
    if kind == "single":
        B = 1
    if kind == "full":
        P, B, ids, top = 10000, 16, 300, 1500
    if kind == "forks":
        P, B, ids, top = 10000, 64, 4000, 40
    out.append("%d %d %d" % (P, B, m))
    for j in range(m):
        if kind == "forks":
            row = (0, 1, 630000) if j == 0 else rng.choice([(1, rng.randint(1, j), j + 1), (1, 1, j + 1), (2, rng.randint(1, j), rng.randint(1, top)), (3, rng.randint(2, j + 1), 0)])
        else:
            what = rng.choice([0, 1, 1, 2, 2, 2, 3])
            row = (what, rng.randint(1, ids), rng.randint(1, ids) if what == 1 else 0 if what == 3 else rng.randint(1, top))
        out.append("%d %d %d" % row)
print("\n".join(out))
