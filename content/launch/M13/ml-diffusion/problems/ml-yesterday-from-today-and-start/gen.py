import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, D = rng.choice([(100, 200), (2000, 10), (10, 2000)]) if t == 1 else (25, 40)
        T = 1000 if t == 1 else 5000 // t
    elif kind == "wide":
        N, D, T = 30, 10, 80
    else:
        N, D, T = rng.randint(1, n), rng.randint(1, n), rng.randint(1, 2 * n)
    if kind == "tiny":
        betas = [10 ** rng.uniform(-12, -7) for _ in range(T)]
    elif kind in ("wild", "wide"):
        betas = [min(0.999, 10 ** rng.uniform(-12, 0)) for _ in range(T)]
    elif kind == "strong":
        betas = [rng.uniform(0.5, 0.999) for _ in range(T)]
    else:
        lo, hi = 0.0001, rng.choice([0.02, 0.3])
        betas = [lo + (hi - lo) * i / max(1, T - 1) for i in range(T)]
    out += ["%d %d %d" % (N, D, T), " ".join("%.6e" % b for b in betas)]
    for _ in range(N):
        out.append(str(rng.choice([1, 2, T, rng.randint(1, T)]) if T > 1 else 1))
        for _ in range(2):
            out.append(" ".join("%.3f" % (rng.uniform(-3, 3) if rng.random() < 0.9 else rng.uniform(-100, 100)) for _ in range(D)))
print("\n".join(out))
