import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def row(v, form="%.2f"):
    return " ".join(form % (x + 0.0) for x in v)


for _ in range(t):
    full = kind in ("full", "endless")
    S = 30 if full else rng.randint(1, 6)
    a = 6 if full else rng.randint(2, 5)
    d = 8 if full else rng.randint(1, 5)
    m = most if full else rng.randint(1, most)
    alpha, beta = rng.choice([0.01, 0.05, 0.1]), rng.choice([0.01, 0.05, 0.1])
    gamma = rng.choice([0.5, 0.8, 0.9, 0.95])
    if kind == "short":
        gamma = rng.choice([0, 0.3, 1])
    stop = {"endless": 0.0, "full": 0.15}.get(kind, rng.choice([0.2, 0.4, 0.6]))
    if kind == "onehot":
        d = S = min(S, 6)
    size = 1.0 if not full else 0.6
    X = [[rng.randint(-10, 10) / 10 * size for _ in range(d)] for _ in range(S)]
    if kind == "onehot":
        X = [[1.0 if i == j else 0.0 for j in range(d)] for i in range(S)]
    nxt = [[-1 if rng.random() < stop else rng.randrange(S) for _ in range(a)] for _ in range(S)]
    rew = [[rng.randint(-20, 20) / 10 for _ in range(a)] for _ in range(S)]
    reach = 900 if kind == "huge" else 1
    theta = [[rng.randint(-100, 100) / 100 * reach for _ in range(a)] for _ in range(d)]
    w = [rng.randint(-100, 100) / 100 for _ in range(d)]
    u = [(2 * rng.randrange(500000) + 1) / 1e6 for _ in range(m)]
    out.append("%d %d %d %d %d %.2f %.2f %.2f" % (S, a, d, m, rng.randrange(S), alpha, beta, gamma))
    out += [row(r) for r in X] + [row(r, "%d") for r in nxt] + [row(r) for r in rew] + [row(r) for r in theta]
    out += [row(w), row(u, "%.6f")]
print("\n".join(out))
