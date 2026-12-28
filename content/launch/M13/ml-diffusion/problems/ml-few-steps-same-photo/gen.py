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
        N, D, T, K = rng.choice([(1000, 1, 1000, 50), (20, 30, 1000, 90), (75, 40, 1000, 19)]) if t == 1 else (5, 8, 250, 60)
    elif kind == "deep":
        N, D, T, K = 3, 4, 80, rng.choice([7, 30, 80])
    else:
        N, D, T = rng.randint(1, n), rng.randint(1, n), rng.randint(1, 3 * n)
        K = T if kind == "every" else rng.randint(1, T)
        if kind == "square":
            D = N
    # the share falls to a small end; each step at least 0.0001 less
    end = rng.choice([0.0002, 0.01, 0.2])
    share = sorted((0.9998 * (end / 0.9998) ** (((i + rng.random() * 0.5) / T) ** 2) for i in range(T)), reverse=True)
    share = ["%.8f" % v for v in share]
    for i in range(1, T):
        if float(share[i]) >= float(share[i - 1]):
            share[i] = "%.8f" % (float(share[i - 1]) - 1e-7)
    out.append("%d %d %d %d" % (N, D, T, K))
    near, off = rng.uniform(0.6, 1.0), 0.1 / D ** 0.5
    out += [" ".join("%.4f" % ((near if i == j else 0) + rng.gauss(0, off)) for j in range(D)) for i in range(D)]
    out += rows(1, D, lambda: rng.gauss(0, 0.3))
    out.append(" ".join(share))
    ends = kind in ("every", "deep")
    out += rows(1, N, lambda: rng.choice([0, 1]) if ends else rng.choice([0, 1, rng.random(), rng.random()]))
    out += rows(N, D, lambda: rng.gauss(0, 1))
    out += rows(K * N, D, lambda: rng.gauss(0, 1))
print("\n".join(out))
