import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, R, C, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for i in range(t):
    full = kind.startswith("full")
    r, c = (R, C) if full else (rng.randint(1, R), rng.randint(1, C))
    k = m if full else rng.randint(1, m)
    greedy = i % 2 if kind != "best" else 1
    lo, hi = {"tie": (0, 2), "two": (-1, 1), "full": (-50, 50), "fulltie": (0, 3), "best": (-3, 3)}.get(kind, (-9, 9))
    out.append("%d %d %d %d %d %d" % (r, c, k, greedy, rng.randrange(r), rng.randrange(c)))
    for _ in range(r):
        out.append(" ".join(str(rng.randint(lo, hi)) for _ in range(c)))
print("\n".join(out))
