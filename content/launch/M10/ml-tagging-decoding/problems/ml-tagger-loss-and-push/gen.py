import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, T, K, kind = A[0], A[1], A[2], A[3], A[4], A[5]
size = {"mix": 3, "big": 300, "full": 8, "short": 4}[kind]
out = [str(t)]


def row(k, s):
    return " ".join("%.2f" % rng.uniform(-s, s) for _ in range(k))


for _ in range(t):
    fixed = kind in ("full", "short")
    b = B if fixed else rng.randint(1, B)
    m = T if fixed else rng.randint(1, T)
    k = K if fixed else rng.randint(1, K)
    out.append("%d %d %d" % (b, m, k))
    lens = [rng.randint(1, 3 if kind == "short" else m) for _ in range(b)]
    if kind == "short":
        lens[0] = m
    out.append(" ".join(map(str, lens)))
    out += [row(k, size) for _ in range(k)]
    for n in lens:
        out.append(" ".join(str(rng.randrange(k)) if i < n else "-1" for i in range(m)))
    for n in lens:
        out += [row(k, size if i < n else 300) for i in range(m)]
print("\n".join(out))
