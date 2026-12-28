import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def row(k, zero):
    w = [0 if rng.random() < zero else rng.randint(1, 100) for _ in range(k)]
    if not sum(w):
        w[rng.randrange(k)] = 1
    v = [x * 10000 // sum(w) for x in w]
    v[max(range(k), key=lambda i: v[i])] += 10000 - sum(v)
    return v


def pick(v):
    return rng.choices(range(len(v)), v)[0]


def show(v):
    return " ".join("%.4f" % (x / 10000) for x in v)


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "stick")
    K, S, M = (4, 6, 6) if kind == "full" else (rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 5))
    if kind == "stick":
        S, M = max(S, 2), max(M, 3)
    m = n if full else rng.randint(1, n)
    zero = {"zero": 0.5, "mix": 0.2}.get(kind, 0.0)
    models = []
    for k in range(K):
        a = row(S, zero)
        b = [row(S, zero) for _ in range(S)]
        c = [row(M, zero) for _ in range(S)]
        if kind == "stick":
            a = [0] * S
            a[0], a[1] = 6000, 4000
            b = [[10000 if i == j else 0 for j in range(S)] for i in range(S)]
            rest = [0] * (M - 3)
            c = [[9000 - 100 * k, 1000 + 100 * k, 0] + rest] + [[500, 4500 + 100 * k, 5000 - 100 * k] + rest for _ in range(S - 1)]
        models.append((a, b, c))
    if kind == "same" and K > 1:
        models[-1] = models[0]
    a, b, c = models[rng.randrange(K)]
    z, sounds = pick(a), []
    for i in range(m):
        if i:
            z = pick(b[z])
        sounds.append(-1 if rng.random() < {"lost": 0.6, "full": 0.1}.get(kind, 0.15) else pick(c[z]))
    if kind == "stick":
        sounds = [0] * (m - 1) + [2]
    out.append("%d %d %d %d" % (K, S, M, m))
    for a, b, c in models:
        out += [show(r) for r in [a] + b + c]
    out.append(" ".join(map(str, sounds)))
print("\n".join(out))
