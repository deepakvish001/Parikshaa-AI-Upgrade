import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]


def tent(n):
    # two flat strips laid over each other step by step
    p = rng.randint(1, n)
    q = n + 1 - p
    return [min(i + 1, n - i, p, q) for i in range(n)]


def lifted(n):
    # sums by remainder of one step are all equal
    s = rng.randint(1, n)
    v = [rng.randint(0, 3) for _ in range(n)]
    for r in range(s):
        v[r] += 9 * ((n - 1) // s + 1) - sum(v[r::s])
    return v


out = [str(t)]
for _ in range(t):
    if kind in ("full", "fullflat"):
        kh = kw = size
        H, W = rng.randint(999000, 1000000), rng.randint(999000, 1000000)
        sh, sw = rng.randint(2, 32), rng.randint(2, 32)
    else:
        kh, kw = rng.randint(1, size), rng.randint(1, size)
        H, W = rng.randint(1, 5), rng.randint(1, 5)
        sh, sw = rng.randint(1, 4), rng.randint(1, 4)
        if kind == "narrow":
            sh, sw = rng.randint(2, 5), rng.randint(2, 5)
            H, W = -(-(kh - 1) // sh) + 1 + rng.randint(0, 1), -(-(kw - 1) // sw) + 1 + rng.randint(0, 1)
    if kind in ("flat", "fullflat"):
        c = rng.randint(0, 9)
        w = [[c] * kw for _ in range(kh)]
    elif kind in ("tent", "narrow"):
        p, q = tent(kh), tent(kw)
        w = [[a * b for b in q] for a in p]
    elif kind == "lift":
        p, q = lifted(kh), lifted(kw)
        w = [[a * b for b in q] for a in p]
        if rng.random() < 0.3:
            w[rng.randrange(kh)][rng.randrange(kw)] += 1
    elif kind == "cross":
        a, b = rng.randint(1, 5), rng.randint(0, 5)
        w = [[a if (e + f) % 2 else b for f in range(kw)] for e in range(kh)]
    else:
        top = 1 if kind == "bits" else 999
        w = [[rng.randint(0, top) for _ in range(kw)] for _ in range(kh)]
    out.append("%d %d %d %d %d %d" % (kh, kw, H, W, sh, sw))
    out += [" ".join(str(min(999, max(0, v))) for v in row) for row in w]
print("\n".join(out))
