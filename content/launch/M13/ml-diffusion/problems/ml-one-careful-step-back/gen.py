import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(r, c, f):
    return [" ".join("%.3f" % max(-10, min(10, f())) for _ in range(c)) for _ in range(r)]


for _ in range(t):
    if kind == "full":
        N, D, T = rng.choice([(1000, 1, 60), (10, 30, 200), (75, 40, 20)]) if t == 1 else (5, 8, 60)
    elif kind == "long":
        N, D, T = 2, 3, 150
    else:
        N, D, T = rng.randint(1, n), rng.randint(1, n), rng.randint(1, 2 * n)
        if kind == "square":
            D = N
    if kind == "strong":
        betas = [rng.uniform(0.2, 0.6) for _ in range(T)]
    else:
        lo, hi = 0.001, rng.choice([0.02, 0.05]) if T > 30 else rng.choice([0.05, 0.3])
        betas = [lo + (hi - lo) * i / max(1, T - 1) for i in range(T)]
    left = 1.0
    for i in range(T):
        # keep enough of the photo to divide by
        betas[i] = float("%.5f" % (betas[i] if left * (1 - betas[i]) > 2e-5 else 0.0001))
        left *= 1 - betas[i]
    out.append("%d %d %d" % (N, D, T))
    near = rng.uniform(0.6, 1.0) if kind != "rough" else 0.0
    off = 0.1 / D ** 0.5 if kind != "rough" else 0.8
    out += [" ".join("%.4f" % ((near if i == j else 0) + rng.gauss(0, off)) for j in range(D)) for i in range(D)]
    out += rows(1, D, lambda: rng.gauss(0, 0.2))
    out.append(" ".join("%.5f" % b for b in betas))
    out += rows(N, D, lambda: rng.gauss(0, 1))
    out += rows(T * N, D, lambda: rng.gauss(0, 1))
print("\n".join(out))
