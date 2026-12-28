import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    m = n if full else rng.randint(6, n)
    c = d if full else rng.randint(1, d) if kind != "noise" else rng.randint(max(1, d // 2), d)
    k = 10 if full else rng.randint(2, min(5, m // 2))
    keep = min(c, 10) if full else rng.randint(1, min(c, 4))
    lam = rng.choice(["0.1", "0.5", "1", "5", "20"])
    fold = [i % k for i in range(m)]
    if kind != "blocks":
        rng.shuffle(fold)
    else:
        fold.sort()
    out.append("%d %d %d %d %s" % (m, c, k, keep, lam))
    out.append(" ".join(map(str, fold)))
    size = [rng.choice([1, 5, 20]) for _ in range(c)]
    shift = [rng.uniform(-10, 10) for _ in range(c)]
    true = [rng.uniform(-6, 6) if kind != "noise" and rng.random() < 0.4 else 0 for _ in range(c)]
    flat = [kind == "flat" and rng.random() < 0.4 for _ in range(c)]
    base = rng.uniform(-20, 20)
    for i in range(m):
        q = [max(-2.4, min(2.4, rng.gauss(0, 1))) + (fold[i] / 2 if kind == "blocks" else 0) for _ in range(c)]
        s = base + rng.gauss(0, 8) + sum(a * b for a, b in zip(true, q))
        # a flat column has one value, but for one row in some cases
        row = [shift[j] + size[j] * q[j] if not flat[j] else round(shift[j], 2) + (3 if i == j else 0) for j in range(c)]
        out.append(" ".join("%.3f" % z for z in row) + " %.2f" % max(-100, min(100, s)))
print("\n".join(out))
