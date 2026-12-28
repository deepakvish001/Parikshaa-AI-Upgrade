import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = rng.randint(1, n)
    size = rng.randint(1, m)
    keep = rng.randint(0, 1)
    epochs = rng.randint(1, 4)
    if kind == "short":
        size, keep = rng.randint(2, 9), 1
        m = size * rng.randint(0, 3) + 1
    if kind == "even":
        size = rng.randint(1, 6)
        m = size * rng.randint(1, 4)
    if kind == "drop":
        size, keep = rng.randint(2, 9), 0
        m = size * rng.randint(1, 3) + size - 1
    if kind == "full":
        size, epochs = rng.randint(1000, 5000), rng.choice([20, 40])
        per = 40000 // t // epochs
        m = size * (per - 1) + rng.randint(1, size - 1)
        m = min(m, 1000000)
    per = (m + size - 1) // size if keep else m // size
    many = per * epochs
    step = rng.randint(1, many)
    if rng.random() < 0.4:
        step = per * rng.randint(1, epochs)
    out.append("%d %d %d %d %d" % (m, size, keep, epochs, step))
    out.append(" ".join("%.4f" % (rng.randint(0, 99999) / 10000) for _ in range(many)))
print("\n".join(out))
