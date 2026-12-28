import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def rows(r, c, top):
    return [" ".join("%.3f" % rng.uniform(-top, top) for _ in range(c)) for _ in range(r)]


for q in range(t):
    if kind == "full":
        m, k, blocks = n, d, L
    else:
        m, k, blocks = rng.randint(1, n), rng.randint(1, d), rng.randint(1, L)
    if kind == "deep":
        blocks = L
    mode = "test" if kind == "test" else "train" if kind in ("deep", "full") else rng.choice(["train", "train", "test"])
    last = 1.0 if kind == "wires" else rng.randint(4, 9) / 10
    wire = 1.0 if kind == "blocks" else rng.choice([0.5, 0.75, 0.8, 0.9])
    out.append("%d %d %d" % (m, k, blocks))
    out.append("%s %.2f %.2f" % (mode, last, wire))
    out += rows(m, k, 2)
    for l in range(1, blocks + 1):
        out += rows(k, k, min(1.0, 2.0 / k))
        out += rows(1, k, 0.5)
        p = 1 - l / blocks * (1 - last)
        coins = []
        while len(coins) < m:
            v = rng.randrange(10000) / 10000
            if abs(v - p) > 0.00001:
                coins.append("%.4f" % v)
        out.append(" ".join(coins))
        for _ in range(k):
            out.append(" ".join("%.2f" % (rng.randrange(100) / 100) for _ in range(k)))
print("\n".join(out))
