import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, N, V, W, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n = N if full else rng.randint(1, N)
    v = V if full else rng.randint(1, V)
    q = 50 if full else rng.randint(1, 4)
    top = 20 if full else rng.randint(1, 6)
    k1 = 0 if kind == "zero" else rng.choice([0.5, 1.2, 1.5, 2, round(rng.uniform(0.01, 5), 2)])
    b = rng.choice([0, 0.75, 1, round(rng.random(), 2)])
    out.append("%d %d %d %d %s %s" % (n, v, q, top, k1, b))

    def pick():
        return min(v - 1, int(v * rng.random() ** 2.5))

    for _ in range(n):
        size = rng.randint(W // 2, W) if full else (0 if kind == "gaps" and rng.random() < 0.4 else rng.randint(0 if kind != "tie" else 2, W if kind != "tie" else 2))
        row = [pick() for _ in range(size)]
        out.append(" ".join(map(str, [size] + row)))
    for _ in range(q):
        size = rng.randint(1, 8 if full else 4)
        row = [rng.randrange(v) if rng.random() < 0.3 else pick() for _ in range(size)]
        if kind == "twice":
            row[-1] = row[0]
        out.append(" ".join(map(str, [size] + row)))
print("\n".join(out))
