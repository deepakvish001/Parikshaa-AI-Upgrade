import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, routes, n, kind = A[0], A[1], A[2], A[3], A[4]


def fine(y, m, al, be, ga):
    l = sum(y[:m]) / m
    b = (sum(y[m:2 * m]) / m - l) / m
    S = [v / l for v in y[:m]]
    for k in range(m, len(y)):
        p = l + b
        if p < 1.5:
            return False
        q = al * y[k] / S[k % m] + (1 - al) * p
        b = be * (q - l) + (1 - be) * b
        l = q
        S[k % m] = ga * y[k] / l + (1 - ga) * S[k % m]
        if not 0.02 < S[k % m] < 50 or l > 1e6:
            return False
    return True


out = [str(t)]
for _ in range(t):
    r = routes if kind in ("wide", "long") else rng.randint(1, routes)
    k = n if kind in ("wide", "long") else rng.randint(2, n)
    m = rng.randint(1, max(1, min(60, k // 2)))
    if kind == "wide":
        m = 12
    if kind == "long":
        m = 7
    if kind == "two":
        k = 2 * m
    steps = rng.randint(1, 8) if kind not in ("wide", "long") else 12
    al, be, ga = [rng.randint(0, 100) / 100 for _ in range(3)]
    if kind == "ends":
        al, be, ga = [rng.choice([0, 1, 0.5]) for _ in range(3)]
    if kind in ("wide", "long"):
        al, be, ga = 0.3, 0.1, 0.2
    out += ["%d %d %d %d" % (r, k, m, steps), "%.2f %.2f %.2f" % (al, be, ga)]
    for _ in range(r):
        for turn in range(30):
            base = rng.randint(100, 900)
            grow = rng.choice([0, 1, 1, 2]) * base / k if kind != "fall" else -0.5 * base / k
            shape = [rng.uniform(0.6, 1.5) for _ in range(m)]
            y = [int(min(10000, max(1, (base + grow * j) * shape[j % m] * rng.uniform(0.9, 1.1)))) for j in range(k)]
            if fine(y, m, al, be, ga):
                break
        else:
            y = [rng.randint(5, 900)] * k
        out.append(" ".join(map(str, y)))
print("\n".join(out))
