import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, top, kind = A[0], A[1], A[2], A[3]
out = [str(n)]
for _ in range(n):
    p, q, r = (rng.randint(-top, top) for _ in range(3))
    if kind == "even":
        r = p
    if kind == "plain" and rng.random() < 0.5:
        q = 0
    if kind == "wrap":
        q, p, r = rng.choice([-1, 1, -2]), rng.randint(top // 2, top), rng.randint(-top, -top // 2)
        if rng.random() < 0.5:
            p, r = r, p
    out.append("%d %d %d %s" % (p, q, r, "%.1f" % (rng.randint(5, 500) / 10)))
print("\n".join(out))
