import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    k = 6 if full else rng.randint(2, 4 if n < 50 else 8)
    m = n if full else rng.randint(1, n)
    q = 6 if full else rng.randint(1, 4)
    rounds = 200 if full else 0 if kind == "zero" else rng.randint(1, 200 if kind == "long" else 6)
    cuts = [1] * k
    for _ in range(100 - k):
        cuts[0 if kind == "shift" and rng.random() < 0.7 else rng.randrange(k)] += 1
    old = [c / 100 for c in cuts]
    new = [rng.random() ** 3 + 0.001 for _ in range(k)]
    if kind == "shift":
        new[-1] += 5
    top = 3 if kind == "tie" else 1000
    out.append("%d %d %d %d" % (m, k, q, rounds))
    out.append(" ".join("%.2f" % v for v in old))
    for _ in range(q):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(k)))
    for _ in range(m):
        c = rng.choices(range(k), new)[0]
        x = [rng.gauss(1.5 if j == c else 0, 1) for j in range(k)]
        p = [o * 2.718281828 ** (1.5 * v) for o, v in zip(old, x)]
        if kind == "holes":
            p = [v if j == c or rng.random() < 0.6 else 0 for j, v in enumerate(p)]
        if kind == "tie":
            p = [rng.choice([1, 1, 2]) for _ in range(k)] if k != 3 else [1, 1, 2]
        whole = sum(p)
        out.append(" ".join("%.4f" % (v / whole) for v in p))
print("\n".join(out))
