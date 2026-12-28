import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    c = 3 if kind in ("full", "colour", "one") else 1 if kind == "grey" else rng.choice([1, 3, 3])
    if kind == "full":
        h = rng.choice([100, 125, 160, 200])
        w = size // h
    elif kind == "long":
        h, w = rng.choice([(1, size), (size, 1)])
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    if kind == "one":
        a = [10000, 0, 0]
        rng.shuffle(a)
    elif kind == "eye":
        a = [2126, 7152, 722]
    else:
        p, q = sorted([rng.randint(0, 10000), rng.randint(0, 10000)])
        a = [p, q - p, 10000 - q]
    out.append("%d %d %d" % (h, w, c))
    out.append(" ".join("%.4f" % (x / 10000) for x in a))
    for _ in range(h):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(w * c)))
print("\n".join(out))
