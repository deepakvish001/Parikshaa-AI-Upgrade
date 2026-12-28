import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a, b = (n, n) if full else (rng.randint(1, n), rng.randint(1, n))
    d = 8 if full else rng.randint(1, 4)
    k = rng.randint(1, min(a, 10 if full else 4))
    crate = list(range(k)) + [rng.randrange(k) for _ in range(a - k)]
    rng.shuffle(crate)
    size = [rng.choice([1, 5, 200]) for _ in range(d)]
    mid = [[rng.uniform(-1, 1) for _ in range(d)] for _ in range(k)]
    fixed = {j: rng.choice([0.1, 0.7, 3, -2.3]) for j in range(d) if kind == "same" and rng.random() < 0.6}

    def row(c):
        if kind == "tie":
            return [rng.randint(0, 2) for _ in range(d)]
        return [round(max(-1000, min(1000, size[j] * (mid[c][j] + rng.gauss(0, 0.6)))), 2) for j in range(d)]

    out.append("%d %d %d %d" % (a, b, d, k))
    for c in crate:
        r = row(c)
        for j in fixed:
            r[j] = fixed[j]
        out.append(" ".join("%.2f" % x for x in r) + " %d" % c)
    far = 3 if kind == "moved" else 0
    for _ in range(b):
        r = row(rng.randrange(k))
        out.append(" ".join("%.2f" % max(-1000, min(1000, x + far * size[j] * 0.3)) for j, x in enumerate(r)))
print("\n".join(out))
