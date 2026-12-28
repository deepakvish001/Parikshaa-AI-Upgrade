import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
f = lambda lo, hi, m: ["%.2f" % rng.uniform(lo, hi) for _ in range(m)]
out = [str(t)]
for _ in range(t):
    full = kind in ("ones", "big")
    m = n if full else rng.randint(2, n)
    d = 8 if full else rng.randint(1, 4)
    epochs = 2 if full else rng.randint(1, 4)
    size = 1 if kind == "ones" else 37 if full else rng.randint(1, 4)
    every = 7 if full else rng.randint(1, 4)
    limit = rng.choice([0.5, 1, 2, 5])
    if kind == "short":
        limit = 1000000
        while size * every < 2 or m % (size * every) == 0:
            m, size, every = rng.randint(2, n), rng.randint(1, 4), rng.randint(1, 4)
    if kind == "clip":
        every, size = rng.randint(2, 4), rng.randint(1, 3)
        m = size * every * rng.randint(1, 3)
    if kind == "even":
        limit = 1000000
        m = size * every * rng.randint(1, 3)
    out.append("%d %d %d %d %d %s %s" % (m, d, epochs, size, every, 0.005 if full else rng.choice([0.01, 0.02, 0.05]), limit))
    out.append(" ".join(f(-2, 2, d)))
    true = [rng.uniform(-3, 3) for _ in range(d)]
    for _ in range(m):
        x = [rng.uniform(-2, 2) for _ in range(d)]
        out.append(" ".join("%.2f" % z for z in x + [sum(a * b for a, b in zip(x, true)) + rng.gauss(0, 2)]))
print("\n".join(out))
