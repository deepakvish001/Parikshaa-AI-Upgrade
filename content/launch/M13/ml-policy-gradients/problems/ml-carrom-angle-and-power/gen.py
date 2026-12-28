import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    w = d if full else rng.randint(1, d)
    low, high = rng.choice([(-5, 2), (-3, 1), (-1, 0.5), (-0.5, 0)])
    out += ["%d %d %g %g" % (m, w, low, high), " ".join("%g" % rng.choice([0.5, 1, 1.5, 3, 45, 90]) for _ in range(w))]
    for _ in range(m):
        far = {"mix": 1, "full": 5, "far": 400, "clip": 1, "mid": 25}[kind]
        mean = [round(rng.uniform(-far, far), 2) for _ in range(w)]
        raw = [round(x + rng.uniform(-2, 2), 2) for x in mean]
        if kind == "clip":
            rho = [rng.choice([low, high, low - 1, high + 1, 7]) for _ in range(w)]
        else:
            rho = [round(rng.uniform(-2.5, 2.5), 2) for _ in range(w)]
        out.append(" ".join("%g" % x for x in raw + mean + rho))
print("\n".join(out))
