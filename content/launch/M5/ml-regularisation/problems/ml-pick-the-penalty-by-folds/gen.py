import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, k, K, q = n, d, 10, L
    else:
        a, k, q = rng.randint(2, n), rng.randint(1, d), rng.randint(1, L)
        K = rng.randint(2, min(10, a))
        if kind == "alone":
            K = min(10, a)
    fold = list(range(1, K + 1)) + [min(rng.randint(1, K), rng.randint(1, K)) if kind == "uneven" else rng.randint(1, K) for _ in range(a - K)]
    rng.shuffle(fold)
    middle = [rng.uniform(-5, 5) for _ in range(k)]
    X = [[round(max(-10.0, min(10.0, rng.gauss(m, 2.5))), 2) + 0.0 for m in middle] for _ in range(a)]
    if kind == "flat":
        for row in X:
            for j in range(k):
                row[j] = round(middle[j], 2)
    true = [rng.choice([0, rng.uniform(-6, 6)]) for _ in range(k)]
    base = rng.uniform(-200, 200)
    noise = 25 if kind == "noisy" else 6
    y = [max(-500.0, min(500.0, base + sum(p * v for p, v in zip(true, row)) + rng.gauss(0, noise))) for row in X]
    lams = set()
    while len(lams) < q:
        lams.add("%.2f" % (10 ** rng.uniform(-0.9, 6 if kind == "wide" else 3.5)))
    lams = sorted(lams, key=float)
    rng.shuffle(lams)
    out.append("%d %d %d %d" % (a, k, K, q))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out += [" ".join("%.2f" % v for v in y), " ".join(map(str, fold)), " ".join(lams)]
print("\n".join(out))
