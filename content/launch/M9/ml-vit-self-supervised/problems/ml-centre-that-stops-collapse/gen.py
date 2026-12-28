import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, V, K, kind = A
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "groups-full")
    a, b, k = (n, V, K) if fixed else (rng.randint(1, n), rng.randint(2, V), rng.randint(2, K))
    Tt = rng.choice([0.2, 0.5, 1, 2])
    Ts = rng.choice([0.1, 0.5, 1])
    pull = [rng.gauss(0, 1) for _ in range(k)]
    near = 0.5
    if kind == "collapse":
        pull[rng.randrange(k)] += rng.choice([5, 20, 60])
    if kind == "few":
        a, k = rng.randint(2, 3), rng.randint(max(3, K - 5), K)
        pull = [0.0] * k
        Tt = rng.choice([0.1, 0.15])
    if kind == "full":
        Tt, Ts, near = 0.04, 0.1, 0.3
    if kind.startswith("groups"):
        if not fixed:
            a, k = 2 * rng.randint(3, max(3, n // 2)), 2 * rng.randint(1, K // 2)
        Tt = rng.choice([0.1, 0.5, 1])
        pull = [rng.gauss(0, 2) * Tt for _ in range(k)]
    gap = rng.uniform(9, 10.5)
    base = []
    for i in range(a):
        row = [rng.gauss(0, 1) + q for q in pull]
        if kind.startswith("groups"):
            row = [rng.gauss(0, 0.8) * Tt + q + (gap * Tt if (i % 2 == 0) == (j < k // 2) else 0) for j, q in enumerate(pull)]
            near = 0.3 * Tt
        base.append(row)
    out += ["%d %d %d" % (a, b, k), "%g %g" % (Tt, Ts)]
    digits = "%.2f" if kind == "full" else "%.3f"
    for v in range(2 + b):
        for r in base:
            out.append(" ".join(digits % max(-100, min(100, q + rng.gauss(0, near))) for q in r))
print("\n".join(out))
