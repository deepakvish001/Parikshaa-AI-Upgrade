import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n_p, n_m, k, n, rounds, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for c in range(t):
    if kind == "full":
        a, b, d, m, e = n_p, n_m, k, n, rounds
    else:
        a, b, d, m, e = rng.randint(1, n_p), rng.randint(1, n_m), rng.randint(1, k), rng.randint(1, n), rng.randint(1, rounds)
    rate = rng.choice([0.01, 0.02, 0.05]) if kind == "full" else rng.choice([0.02, 0.05, 0.1])
    shrink = {"loose": 0, "tight": 0.5}.get(kind, rng.choice([0.02, 0.1, 0.3]))
    out.append("%d %d %d %d %d %g %g" % (a, b, d, m, e, rate, shrink))
    one = rng.randrange(a)
    for _ in range(m):
        u = one if kind == "loner" else rng.randrange(a)
        out.append("%d %d %d" % (u, rng.randrange(b), 4 if kind == "same" else rng.randint(1, 5)))
    for _ in range(a + b):
        out.append(" ".join("%.3f" % rng.uniform(-0.3, 1.0) for _ in range(d)))
print("\n".join(out))
