import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, K, M, L, V, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "short")
    v = V if full else rng.randint(1, V)
    k = K if full else rng.randint(1, K)
    m = M if full else rng.randint(1, M)
    alpha = rng.choice(["0.01", "0.5", "1", "2.5", "40", "1000"])
    low = rng.randint(0, 45)
    high = rng.randint(55, 100)
    if kind == "narrow":
        low = high = rng.randint(0, 100)
    out.append("%d %s %d %d" % (v, alpha, low, high))
    out.append("%d %d" % (k, m))
    step = [rng.randrange(v) for _ in range(v)]
    made = []
    for r in range(k + m):
        size = rng.randint(1, 2) if kind == "short" else L if full else rng.randint(1, L)
        w = min(v - 1, int(rng.random() ** 3 * v))
        page = []
        style = rng.random()
        for _ in range(size):
            page.append(w)
            if r >= k and style < 0.2:
                continue
            if r >= k and style > 0.8:
                w = rng.randrange(v)
            else:
                w = step[w] if rng.random() < 0.6 else min(v - 1, int(rng.random() ** 3 * v))
        if kind == "same" and made and rng.random() < 0.6:
            page = rng.choice(made)
        made.append(page)
        out.append(" ".join(map(str, [len(page)] + page)))
print("\n".join(out))
