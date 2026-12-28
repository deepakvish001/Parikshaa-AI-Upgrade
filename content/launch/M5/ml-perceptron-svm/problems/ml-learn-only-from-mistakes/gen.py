import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, passes, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    m = n if full else rng.randint(1, n)
    k = d if full else rng.randint(1, d)
    p = passes if full else rng.randint(1, passes)
    top = 1000 if full or kind == "wide" else rng.choice([1, 2, 5])
    hidden = [rng.randint(-5, 5) for _ in range(k)]
    out.append("%d %d %d" % (m, k, p))
    for i in range(m):
        x = [rng.randint(-top, top) for _ in range(k)]
        if kind == "zero" and rng.random() < 0.5:
            x = [0] * k
        s = sum(a * b for a, b in zip(hidden, x)) + 1
        y = 1 if s > 0 else -1
        if kind in ("mixed", "fullmixed", "zero") and rng.random() < 0.2:
            y = -y
        if kind == "one":
            y = -1
        out.append(" ".join(map(str, x + [y])))
print("\n".join(out))
