import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, H, V, M, q, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
full = kind == "full"
for _ in range(t):
    h = H if full else rng.randint(1, H)
    v = V if full else rng.randint(1, V)
    m = M if full else rng.randint(0, M)
    if kind == "empty" and rng.random() < 0.4:
        m = 0
    d = [rng.randint(0, 10000) / 10000, rng.randint(0, 20000) / 10000, rng.randint(0, 30000) / 10000]
    e = rng.randint(0, 10000) / 10000
    if kind == "ends":
        d = [rng.choice([0, 1]), rng.choice([0, 2]), rng.choice([0, 3])]
        e = rng.choice([0, 1])
    ea, la = [], []
    for _ in range(m):
        a, b = rng.randrange(h), rng.randrange(v)
        if kind in ("skew", "full"):
            a, b = int(h * rng.random() ** 3), int(v * rng.random() ** 2)
            if rng.random() < 0.2:
                a, b = 0, v - 1
        if kind == "empty":
            a, b = a // 2, b // 2
        ea.append(a)
        la.append(b)
    out += ["%d %d %d %d" % (h, v, m, q), "%.4f %.4f %.4f %.4f" % (*d, e), " ".join(map(str, ea)), " ".join(map(str, la))]
    for _ in range(q):
        out.append("%d %d" % (rng.randrange(h), rng.randrange(v)))
print("\n".join(out))
