import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(2, n)
    k = d if full else rng.randint(1, d)
    top = 1000 if full or kind == "wide" else rng.choice([1, 2, 4])
    w = [rng.randint(-top, top) for _ in range(k)]
    if not any(w):
        w[rng.randrange(k)] = rng.choice([-1, 1]) * rng.randint(1, top)
    X = [[rng.randint(-top, top) for _ in range(k)] for _ in range(m)]
    z = [sum(p * q for p, q in zip(w, x)) for x in X]
    if kind in ("split", "full"):
        cut = sorted(z)[m // 2]
        y = [1 if v >= cut else -1 for v in z]
        b = -cut + rng.randint(0, 3)
    else:
        y = [rng.choice([1, -1]) for _ in range(m)]
        b = rng.randint(-3 * top, 3 * top)
    if kind == "same":
        X = [X[0][:] for _ in range(m)]
    if len(set(y)) < 2:
        y[rng.randrange(m)] *= -1
    out.append("%d %d %d" % (m, k, b))
    out.append(" ".join(map(str, w)))
    out += [" ".join(map(str, x + [v])) for x, v in zip(X, y)]
print("\n".join(out))
