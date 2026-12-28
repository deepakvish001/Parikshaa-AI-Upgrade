import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    c = k if kind == "full" else rng.randint(2, k)
    top = {"calm": 4, "huge": 1000, "holes": 6, "full": 20}[kind]
    blank = rng.choice([-1, -100]) if rng.random() < 0.5 else rng.randrange(c)
    share = {"calm": 0.25, "huge": 0.25, "holes": 0.75, "full": 0.4}[kind]
    out.append("%d %d %d" % (m, c, blank))
    for _ in range(m):
        out.append(" ".join("%g" % round(rng.uniform(-top, top), 2) for _ in range(c)))
    out.append(" ".join(str(blank if rng.random() < share else rng.randrange(c)) for _ in range(m)))
print("\n".join(out))
