import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, a0, d0, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n = n0 if full else rng.randint(1, n0)
    a = a0 if full else rng.randint(1, a0)
    b = max(1, a0 // 2) if full else rng.randint(1, a0)
    d = d0 if full else rng.randint(1, d0)
    if kind == "sided":
        a, b = rng.randint(1, 2), a0
    axis = [rng.uniform(-1, 1) for _ in range(d)]
    push = rng.choice([0, 0.3, 1]) if not full else 0.15

    def row(way):
        if kind == "whole":
            return " ".join(str(rng.randint(-1, 1)) for _ in range(d))
        scale = rng.choice([0.5, 5, 50]) if kind == "long" else 10
        return " ".join("%.2f" % max(-100, min(100, scale * (rng.gauss(0, 0.5) + way * push * x))) for x in axis)

    rows = [row(1) for _ in range(n)] + [row(-1) for _ in range(n)]
    if kind == "copies":
        for i in range(2 * n):
            if rng.random() < 0.6:
                rows[i] = rows[rng.randrange(2 * n)]
    rows += [row(1) for _ in range(a)] + [row(-1) for _ in range(b)]
    out.append("%d %d %d %d" % (n, a, b, d))
    out += rows
print("\n".join(out))
