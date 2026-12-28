import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, A_, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    s_, a_, m = (S, A_, n) if full else (rng.randint(1, S), rng.randint(1, A_), rng.randint(1, n))
    alpha = rng.choice([0.05, 0.1, 0.3, 0.5, 0.8, 1])
    gamma = rng.choice([0, 0.5, 0.9, 0.95, 1])
    if kind == "whole":
        alpha, gamma = 1, 1
    if kind == "full":
        alpha, gamma = 0.1, 0.95
    top = {"tie": 1, "whole": 3}.get(kind, 100)
    leave = {"end": 0.8, "never": 0.0}.get(kind, 0.2)
    out += ["%d %d %d" % (s_, a_, m), "%g %g" % (alpha, gamma)]
    s = rng.randrange(s_)
    for i in range(m):
        z = -1 if rng.random() < leave else rng.randrange(s_)
        c = rng.randint(0, 1)
        if kind == "one":
            c = 1
        out.append("%d %d %d %d %d" % (s, rng.randrange(a_), rng.randint(-top, top), z, c))
        s = z if z >= 0 else rng.randrange(s_)
print("\n".join(out))
