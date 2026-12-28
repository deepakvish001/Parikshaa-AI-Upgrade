import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, D, K, kind = A
out = [str(t)]
truth = []
for _ in range(t):
    k = K if t == 1 else rng.randint(2, K)
    d = D if t == 1 else rng.randint(k, D)
    # d directions at right angles; the first is the shared one that says nothing about the class
    axes = []
    while len(axes) < d:
        v = [rng.gauss(0, 1) for _ in range(d)]
        for a in axes:
            dot = sum(x * y for x, y in zip(v, a))
            v = [x - dot * y for x, y in zip(v, a)]
        size = sum(x * x for x in v) ** 0.5
        if size > 0.1:
            axes.append([x / size for x in v])
    along = [rng.choice([-1, 1]) * rng.uniform(1.5, 2.5) for _ in range(k)]
    scale = [10 ** rng.uniform(-2, 4) for _ in range(d)]
    if kind == "mild":
        scale = [10 ** rng.uniform(-1, 1) for _ in range(d)]
    shift = [s * rng.uniform(-6, 6) for s in scale]
    flat = rng.randrange(d) if kind == "flat" else -1

    def photo(c):
        p = [rng.uniform(-0.12, 0.12) for _ in range(d)]
        p[0] = along[c] + rng.uniform(-9, 9)
        if c > 0:
            p[c] += 1.5
        x = [sum(p[i] * axes[i][j] for i in range(d)) for j in range(d)]
        x = [v * s + o for v, s, o in zip(x, scale, shift)]
        if flat >= 0:
            x.append(shift[flat])
        return " ".join("%.7g" % v for v in x)

    if kind == "rare":
        weight = [1.0] + [0.06] * (k - 1)
    else:
        weight = [rng.uniform(0.5, 1) for _ in range(k)]
    labels = [c for c in range(k) for _ in range(6)]
    labels += rng.choices(range(k), weight, k=max(0, n - len(labels)))
    rng.shuffle(labels)
    few = m if t == 1 else rng.randint(1, m)
    if kind == "one":
        few = rng.choice([1, 1, few])
    asked = rng.choices(range(k), k=few)
    if kind == "one":
        asked = [rng.randrange(k)] * few
    truth += asked
    out.append("%d %d %d %d" % (len(labels), few, d + (flat >= 0), k))
    out += [photo(c) for c in labels]
    out.append(" ".join(map(str, labels)))
    out += [photo(c) for c in asked]
print("\n".join(out))
