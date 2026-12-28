import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        h = rng.choice([200, 250, 300])
        w = size // h
    elif kind == "long":
        h, w = rng.choice([(1, size), (size, 1)])
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    if kind == "few":
        pool = [rng.randint(0, 255) for _ in range(rng.randint(1, 4))]
    elif kind == "one":
        pool = [rng.randint(0, 255)]
    elif kind == "pale":
        low = rng.randint(0, 220)
        pool = list(range(low, low + 30))
    elif kind == "ends":
        pool = [0, 0, 255, 254, 1]
    else:
        pool = list(range(256))
    if kind == "full":
        weights = [1 + (v * 7919 % 97) * (3 if 90 < v < 150 else 0) for v in range(256)]
        vals = rng.choices(pool, weights, k=h * w)
    elif kind == "half":
        n = h * w
        low = rng.randint(0, 100)
        vals = [low] * max(1, n - 2 * rng.randint(1, 15))
        while len(vals) < n:
            vals.append(rng.randint(low + 1, 255))
        rng.shuffle(vals)
    else:
        vals = [rng.choice(pool) for _ in range(h * w)]
    out.append("%d %d" % (h, w))
    for r in range(h):
        out.append(" ".join(map(str, vals[r * w:r * w + w])))
print("\n".join(out))
