import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k_max, d_max, kind = A[0], A[1], A[2], A[3], A[4]


def play(rows, k, start, lr, b1, b2, eps):
    d = len(start)
    m, v = [0.0] * d, [0.0] * d
    for g in rows[:k]:
        m = [b1 * a + (1 - b1) * x for a, x in zip(m, g)]
        v = [b2 * a + (1 - b2) * x * x for a, x in zip(v, g)]
    runs, sizes = [], []
    for code in range(5):
        a = [0.0] * d if code in (1, 4) else m
        b = [0.0] * d if code in (2, 4) else v
        n = 0 if code in (3, 4) else k
        w, out = start, []
        for g in rows[k:]:
            n += 1
            a = [b1 * p + (1 - b1) * x for p, x in zip(a, g)]
            b = [b2 * p + (1 - b2) * x * x for p, x in zip(b, g)]
            w = [p - lr * (q / (1 - b1 ** n)) / ((r / (1 - b2 ** n)) ** 0.5 + eps) for p, q, r in zip(w, a, b)]
            out.append(w)
        runs.append(out)
        sizes.append(sum((p - q) ** 2 for p, q in zip(out[0], start)) ** 0.5)
    return runs, sizes


out = [str(t)]
for case in range(t):
    while True:
        k = k_max if kind == "big" else rng.randint(1, k_max)
        d = d_max if kind == "big" else rng.randint(2 if kind == "dead" else 1, d_max)
        s = rng.randint(1, 5)
        lr = rng.choice([0.01, 0.03, 0.1, 0.5])
        b1, b2 = rng.choice([0.9, 0.9, 0.8, 0.5]), rng.choice([0.999, 0.99, 0.95, 0.7])
        eps = rng.choice([0.00000001, 0.001])
        code = 3 + case % 2 if kind == "late" else rng.randrange(5)
        mean = [rng.uniform(-3, 3) for _ in range(d)]
        rows = [[round(rng.gauss(c, 1), 3) for c in mean] for _ in range(k + s)]
        if kind == "dead":
            for g in rows:
                g[0] = 0.0
        start = [round(rng.uniform(-3, 3), 3) for _ in range(d)]
        runs, sizes = play(rows, k, start, lr, b1, b2, eps)
        log = [[round(x, 6) for x in w] for w in runs[code]]
        apart = min(max(abs(p - q) for x, y in zip(runs[c], log) for p, q in zip(x, y)) for c in range(5) if c != code)
        if apart >= 0.0002 and sizes[0] >= 0.0002:
            break
    out.append("%d %d %d %s %s %s %.8f" % (k, s, d, lr, b1, b2, eps))
    out += [" ".join("%.3f" % x for x in g) for g in rows]
    out.append(" ".join("%.3f" % x for x in start))
    out += [" ".join("%.6f" % x for x in w) for w in log]
print("\n".join(out))
