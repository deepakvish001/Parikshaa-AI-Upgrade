import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, n, D, d, Q, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    s, b, a, e, q = (S, n, D, d, Q) if full else (rng.randint(2, S), rng.randint(1, n), rng.randint(1, D), rng.randint(1, d), rng.randint(1, Q))
    if kind == "wide":
        b, q = rng.randint(3, n), rng.randint(1, 4)
    if kind == "roomy":
        q = s * b + rng.randint(0, 3)
    if kind == "exact":
        q = b * rng.randint(1, 3)
    m = rng.choice([0.5, 0.9, 0.99, 0.999]) if kind != "ends" else rng.choice([0, 1])
    lr = rng.choice([0.1, 0.3, 1]) if kind != "ends" else rng.choice([0, 1])
    T = rng.choice([0.1, 0.2, 0.5, 1]) if not full else 0.2
    out += ["%d %d %d %d %d" % (s, b, a, e, q), "%g %g %g" % (m, lr, T)]
    out += [" ".join("%.2f" % rng.gauss(0, 1) for _ in range(e)) for _ in range(a)]
    for _ in range(s):
        base = [[rng.gauss(0, 1) for _ in range(a)] for _ in range(b)]
        for _ in range(2):
            for r in base:
                out.append(" ".join("%.2f" % (v + rng.gauss(0, 0.4)) for v in r))
print("\n".join(out))
