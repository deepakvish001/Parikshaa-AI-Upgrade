import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = r if kind == "full" else rng.randint(1, r)
    b = c if kind == "full" else rng.randint(1, c)
    top = {"small": 5, "sparse": 3, "full": 9999, "big": 1000000}[kind]
    rows = []
    for _ in range(a):
        empty = rng.random() < {"small": 0.1, "sparse": 0.4, "full": 0.05, "big": 0.2}[kind]
        rows.append([0 if empty or (kind == "sparse" and rng.random() < 0.5) else rng.randint(0, top) for _ in range(b)])
    if not any(map(any, rows)):
        rows[rng.randrange(a)][rng.randrange(b)] = rng.randint(1, top)
    out.append("%d %d" % (a, b))
    out += [" ".join(map(str, row)) for row in rows]
print("\n".join(out))
