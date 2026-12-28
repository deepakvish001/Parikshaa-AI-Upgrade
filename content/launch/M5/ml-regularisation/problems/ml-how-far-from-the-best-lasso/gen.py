import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "tall"):
        a, k, q = n, d, m
    else:
        a, k, q = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
        if kind == "wide":
            k = d
            a = rng.randint(1, max(1, d - 1))
    X = [[round(max(-10.0, min(10.0, rng.gauss(0, 2))), 2) + 0.0 for _ in range(k)] for _ in range(a)]
    if kind == "zero":
        for j in range(k):
            if rng.random() < 0.5:
                for row in X:
                    row[j] = 0.0
    true = [rng.choice([0, 0, rng.randint(-60, 60) / 10]) for _ in range(k)]
    noise = 0 if kind == "exact" else 3
    y = [max(-100.0, min(100.0, sum(p * v for p, v in zip(true, row)) + rng.gauss(0, noise))) for row in X]
    if kind == "exact":
        # one decimal in X and in the weights, so that y keeps every digit
        X = [[round(v, 1) + 0.0 for v in row] for row in X]
        y = [sum(p * v for p, v in zip(true, row)) for row in X]
        if max(abs(v) for v in y) > 100:
            true = [0.0] * k
            y = [0.0] * a
    y = [round(v, 2) + 0.0 for v in y]
    lam = rng.uniform(50, 1000) if kind == "heavy" else rng.uniform(0.05, 3)
    lam = max(0.01, round(lam, 2))
    W = []
    for g in range(q):
        style = rng.choice(["good", "near", "wild", "none"]) if kind != "exact" else rng.choice(["true", "near", "none"])
        if style == "good" and a * k > 2000:
            style = "near"
        if style == "none":
            w = [0.0] * k
        elif style == "true":
            w = list(true)
        elif style == "near":
            w = [v + rng.gauss(0, 0.2) if v else 0.0 for v in true]
        elif style == "wild":
            w = [rng.uniform(-9, 9) for _ in range(k)]
        else:
            # a few rounds of real training
            w = [0.0] * k
            e = list(y)
            size = [sum(row[j] ** 2 for row in X) for j in range(k)]
            for _ in range(rng.choice([1, 3, 20])):
                for j in range(k):
                    if size[j] == 0:
                        continue
                    p = sum(row[j] * v for row, v in zip(X, e)) + size[j] * w[j]
                    new = max(abs(p) - a * lam, 0.0) * (1 if p > 0 else -1) / size[j]
                    e = [v + row[j] * (w[j] - new) for v, row in zip(e, X)]
                    w[j] = new
        W.append([round(max(-100.0, min(100.0, v)), 3) + 0.0 for v in w])
    out.append("%d %d %d %.2f" % (a, k, q, lam))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out.append(" ".join("%.2f" % v for v in y))
    out += [" ".join("%.3f" % v for v in w) for w in W]
print("\n".join(out))
