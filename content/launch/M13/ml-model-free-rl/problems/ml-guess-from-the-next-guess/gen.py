import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep")
    s = S if full else rng.randint(1, S)
    m = n if full else rng.randint(1, n)
    alpha = rng.choice([0.1, 0.25, 0.5, 0.9, 1]) if not full else rng.choice([0.05, 0.1])
    gamma = rng.choice([0, 0.5, 0.9, 1]) if not full else rng.choice([0.95, 1])
    top = 1000 if kind == "high" else 60
    out.append("%d %d %s %s" % (s, m, alpha, gamma))
    out.append(" ".join(str(0 if kind == "deep" else rng.randint(0, top)) for _ in range(s)))
    here = rng.randrange(s)
    for _ in range(m):
        if kind == "deep":
            z = here + 1 if here + 1 < s else -1
        elif kind == "ends":
            z = -1 if rng.random() < 0.6 else rng.randrange(s)
        else:
            z = -1 if rng.random() < 0.2 else rng.randrange(s)
        out.append("%d %d %d" % (here, rng.randint(1, 100 if kind == "high" else 20), z))
        here = z if z >= 0 else (0 if kind == "deep" else rng.randrange(s))
print("\n".join(out))
