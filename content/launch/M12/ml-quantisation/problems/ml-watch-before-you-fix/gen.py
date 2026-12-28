import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    how = rng.choice(["bell", "pos", "neg", "sides", "spike", "same", "zero"]) if kind in ("mix", "full") else kind
    if kind == "full":
        how = rng.choice(["bell", "spike", "pos"])
        k = rng.choice([10, 50, 400])
        n = max(1, size * 7 // 10 // k)
        u = size - k * n
    else:
        k = rng.randint(1, max(1, min(12, size // 3)))
        n = rng.randint(1, max(1, size // k))
        u = rng.randint(1, size)
    b = rng.randint(2, 8)
    m = rng.choice([0, 0.1, 0.5, 0.75, 0.9, 0.99])
    p = rng.choice([0, 0.1, 1, 2.5, 5, 10, 25, 49])
    top = rng.choice([5, 3000, 90000])
    base = rng.randint(-top, top)

    def draw(row):
        if how == "zero":
            return 0
        if how == "same":
            return base
        if how == "bell":
            return max(-900000, min(900000, int(rng.gauss(0, top))))
        if how == "pos":
            return top + rng.randint(0, 2 * top)
        if how == "neg":
            return -top - rng.randint(0, 2 * top)
        if how == "sides":
            return (1 if row % 2 else -1) * rng.randint(top, 3 * top)
        return rng.randint(-top, top) * (10 if rng.random() < 0.01 else 1)

    rows = [[draw(r) for _ in range(n)] for r in range(k)]
    late = [draw(r) for r in range(u)]
    if how not in ("zero",):
        late = [rng.choice(rng.choice(rows)) if rng.random() < 0.2 else a for a in late]
        if how == "same":
            late = [a + rng.choice([0, 0, 1, -1]) for a in late]
    out.append("%d %d %d %d %.2f %.2f" % (k, n, u, b, m, p))
    for row in rows + [late]:
        out.append(" ".join("%.3f" % (a / 1000) for a in row))
print("\n".join(out))
