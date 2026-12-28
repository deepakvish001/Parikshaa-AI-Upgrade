import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, D, V, K, S, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "even")
    m = n if full else rng.randint(1, n)
    d, v, k = (D, V, K) if full else (rng.randint(1, D), rng.randint(1, V), rng.randint(1, K))
    s = S if full else rng.randint(1, S)
    beta = rng.choice([0.01, 0.1, 0.5, 1, round(rng.uniform(0.01, 10), 2)])
    if kind == "big":
        beta = rng.randint(3, 10)
    alpha = [1] * k if kind == "even" else [rng.choice([0.1, 0.5, 1, 5, round(rng.uniform(0.01, 10), 2)]) for _ in range(k)]
    home = [rng.randrange(k) for _ in range(d)]
    doc = [rng.randrange(d) for _ in range(m)]
    if rng.random() < 0.6:
        doc.sort()
    word = []
    for x in doc:
        w = rng.randrange(v)
        if rng.random() < 0.8:
            w = min(v - 1, w - w % k + home[x])
        word.append(w)
    topic = [rng.randrange(k) for _ in range(m)]
    share = {"pins": 0.5, "free": 0}.get(kind, 0.1)
    pins = [1 if rng.random() < share else 0 for _ in range(m)]
    out.append("%d %d %d %d %d %s" % (m, d, v, k, s, beta))
    out += [" ".join(map(str, row)) for row in (alpha, doc, word, topic, pins)]
    for _ in range(s):
        out.append(" ".join("%.6f" % (rng.randrange(1000000) / 1000000) for _ in range(m)))
print("\n".join(out))
