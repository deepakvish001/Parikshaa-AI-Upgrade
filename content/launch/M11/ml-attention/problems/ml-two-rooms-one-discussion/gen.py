import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def rows(count, width, top):
    for _ in range(count):
        out.append(" ".join("%.4f" % rng.uniform(-top, top) for _ in range(width)))


for _ in range(t):
    full = kind.startswith("full")
    b = 1 if full else rng.randint(1, 3)
    n = big if full else rng.randint(1, big)
    m = big - 100 if full else rng.randint(1, big)
    d, e, k, v = (16, 15, 14, 6) if full else (rng.randint(1, 5) for _ in range(4))
    alone = kind in ("self", "fullself") or (kind == "mix" and rng.random() < 0.5)
    if alone:
        m = e = 0
    src, wide = (m, e) if m else (n, d)
    top = {"loud": 2.5}.get(kind, 1.5)
    if full:
        top = 1.0
    if kind == "whole":
        lengths = [src] * b
    elif kind == "one":
        lengths = [1] * b
    else:
        lengths = [rng.randint(max(1, src // 2), src) for _ in range(b)]
    out.append("%d %d %d %d %d %d %d" % (b, n, d, m, e, k, v))
    out.append(" ".join(map(str, lengths)))
    rows(b * n, d, top)
    rows(b * m, e, top)
    rows(d, k, 1.0)
    rows(wide, k, 1.0)
    rows(wide, v, 5.0)
print("\n".join(out))
