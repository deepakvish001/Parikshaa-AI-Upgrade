import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, steps, kind = A
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    m = n if full else rng.randint(1, n)
    dd = d if full else rng.randint(1, d)
    kk = k if full else rng.randint(1, k)
    st = steps if full else rng.randint(0, steps)
    if kind == "even":
        each = max(1, m // kk)
        m = each * kk
        sizes = [each] * kk
    elif kind in ("skew", "fullskew"):
        sizes = [0] * kk
        big = rng.randrange(kk)
        for _ in range(m):
            sizes[big if rng.random() < 0.9 else rng.randrange(kk)] += 1
    else:
        cut = sorted(rng.randint(0, m) for _ in range(kk - 1))
        sizes = [b - a for a, b in zip([0] + cut, cut + [m])]
    lr = rng.choice(["0.001", "0.005", "0.01"])
    out.append("%d %d %d %d %s" % (m, dd, kk, st, lr))
    out.append(" ".join(map(str, sizes)))
    truth = [rng.randint(-200, 200) / 100 for _ in range(dd)]
    out.append(" ".join("%.2f" % (rng.randint(-300, 300) / 100) for _ in range(dd)))
    for i, size in enumerate(sizes):
        p = {"none": 0.0, "all": 1.0, "even": 1.0}.get(kind, rng.choice([0.0, 0.2, 0.6, 1.0]))
        if size == max(sizes) and kind not in ("none", "all", "even"):
            p = 0.5
        for _ in range(size):
            x = [rng.randint(-300, 300) / 100 for _ in range(dd)]
            y = sum(a * b for a, b in zip(x, truth)) / 2 + 2 * i % 7 - 3
            keep = 1 if rng.random() < p else 0
            y = max(-20.0, min(20.0, y)) if keep else 20.0
            out.append(" ".join("%.2f" % v for v in x + [y]) + " %d" % keep)
print("\n".join(out))
