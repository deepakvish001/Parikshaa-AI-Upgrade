import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, n, M, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
full = kind == "full"
out = [str(t)]


def table(r, c, s):
    return [" ".join("%.4f" % max(-100, min(100, rng.gauss(0, s))) for _ in range(c)) for _ in range(r)]


for _ in range(t):
    v = V if full else rng.randint(2, V)
    d, h = (8, 7) if full else (rng.randint(1, 4), rng.randint(1, 4))
    size = n if full else rng.randint(1, n)
    m = M if full else rng.randint(1, M)
    out.append("%d %d %d %d %d" % (v, d, h, size, m))
    out.append(" ".join(str(rng.randrange(v)) for _ in range(size)))
    first = rng.randrange(v)
    for _ in range(m):
        k = L if full or kind == "long" else rng.randint(1, L)
        e = [rng.randrange(v) for _ in range(k)]
        if kind == "same":
            e[0] = first
        out.append(" ".join(map(str, [k] + e)))
    big = 9 if kind == "huge" else 1
    out += table(v, d, big)
    out += table(1, d, 0.001 if full else 0.0 if kind == "still" else 0.3)
    out += table(d, h, big if big > 1 else 0.7) + table(d, h, big if big > 1 else 0.7) + table(d, h, 1) + table(h, v, big)
print("\n".join(out))
