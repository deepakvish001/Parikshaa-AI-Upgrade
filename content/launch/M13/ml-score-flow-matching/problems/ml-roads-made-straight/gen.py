import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, d, M, K, kind = A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def show(rows):
    return [" ".join("%.4f" % v for v in r) for r in rows]


for _ in range(t):
    full = kind.startswith("full")
    D = d if full else rng.randint(1, d)
    Mi = M if full else 2 * rng.randint(1, M // 2)
    Ki = K if full else rng.randint(1, K)
    # J = F F^T + floor, so the pair is a real Gaussian
    n = 2 * D
    F = [[rng.randint(-10, 10) / 10 for _ in range(n)] for _ in range(n)]
    J = [[sum(F[i][k] * F[j][k] for k in range(n)) + (0.5 if i == j else 0) for j in range(n)] for i in range(n)]
    if kind == "apart":
        for i in range(D):
            for j in range(D):
                J[i][D + j] = J[D + j][i] = 0.0
    q = 0 if kind == "clean" else rng.choice([0, 0.05, 0.3, 1, 2.5])
    if kind == "fullgrain":
        q = 0.7
    out.append("%d %d %d %.4f" % (D, Mi, Ki, q))
    out += show([[rng.gauss(0, 2) for _ in range(D)] for _ in range(2)])
    out += show([r[:D] for r in J[:D]]) + show([r[D:] for r in J[D:]]) + show([r[D:] for r in J[:D]])
print("\n".join(out))
