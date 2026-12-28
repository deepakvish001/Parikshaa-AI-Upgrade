import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a, b, c = (n, m, d) if kind == "full" else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d))
    if kind == "half":
        grid = [rng.choice([2, 4, 10]) for _ in range(c)]
    elif kind == "one":
        grid = [1] * c
    else:
        grid = [rng.choice([1, 3, 5, 10, 100, 1000]) for _ in range(c)]
    span = rng.choice([1, 2, 3]) if kind != "full" else 400

    def value(g):
        if kind == "half":
            return rng.randint(-span * 2, span * 2) * g // 2
        return rng.randint(-span * g, span * g)

    rows = [[value(g) for g in grid] for _ in range(a + b)]
    if kind == "full":
        for i in range(a, a + b):
            if rng.random() < 0.3:
                src = rows[rng.randrange(a)]
                rows[i] = [v + rng.randint(-(g // 4), g // 4) for v, g in zip(src, grid)]
    out.append("%d %d %d" % (a, b, c))
    out.append(" ".join(map(str, grid)))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
