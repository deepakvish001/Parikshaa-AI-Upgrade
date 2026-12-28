import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    size = T if kind == "full" else rng.randint(3, T)
    m = rng.randint(1, min(size, 40 if kind == "full" else 9))
    if kind == "wide":
        m = rng.randint(max(1, size // 3), size)
    b = rng.randint(1, 60)
    if kind == "even" or b == 1:
        n = m * b
    else:
        n = (m - 1) * b + rng.randint(1, b - 1)
        if n < b:
            n = b
    m = -(-n // b)
    w = rng.randint(1, min(500, (size - 1) // 2))
    if kind == "short":
        w = max(1, min(500, (size - 1) // 2) - rng.randint(0, 2))
    bad = rng.randrange(m)
    jump = rng.uniform(0.3, 1.5)
    top = rng.uniform(2, 6)
    log = []
    for s in range(size):
        v = top / (1 + 3.0 * s / size) + rng.uniform(-0.2, 0.2)
        if kind == "flat":
            v = 2 + rng.choice([0, 0, 1])
        elif s % m == bad:
            v += jump
        log.append(max(0.0, v))
    if kind in ("once", "full"):
        for _ in range(1 + size // 40):
            log[rng.randrange(size)] += rng.uniform(5, 60)
    out += ["%d %d %d %d" % (size, n, b, w), " ".join("%.4f" % v for v in log)]
print("\n".join(out))
