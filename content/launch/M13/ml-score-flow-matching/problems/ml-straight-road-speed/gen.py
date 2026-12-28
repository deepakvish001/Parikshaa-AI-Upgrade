import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
f = lambda row: " ".join("%.4f" % v for v in row)
for _ in range(t):
    full = kind in ("full", "farfull")
    a, k, e = (n, m, d) if full else [rng.randint(1, v) for v in (n, m, d)]
    far = kind in ("far", "farfull")
    out.append("%d %d %d" % (a, k, e))
    out += [f([rng.gauss(0, 1) for _ in range(e)]) for _ in range(e + 2)]
    out.append(" ".join(str(rng.choice([1, 2, 5, 40, 1000])) for _ in range(k)))
    P = [[rng.uniform(-3, 3) for _ in range(e)] for _ in range(k)]
    if kind == "same":
        P = [P[0]] * k
    out += [f(p) for p in P]
    out.append(" ".join(str(rng.randrange(k)) for _ in range(a)))
    out.append(f([{"start": 0.0, "late": round(rng.uniform(0.9, 0.99), 2)}.get(kind, round(rng.uniform(0, 0.95), 2)) for _ in range(a)]))
    out += [f([max(-100, min(100, rng.gauss(0, 1) * (45 if far and rng.random() < 0.6 else 1))) for _ in range(e)]) for _ in range(a)]
print("\n".join(out))
