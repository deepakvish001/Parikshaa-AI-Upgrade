import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        k, D, Q = [(300, 6, 60), (12, 30, 90)][seed % 2]
    else:
        k, D, Q = rng.randint(1, size), rng.randint(1, 4), rng.randint(1, 3)
    m = rng.choice(["0.1", "0.3", "0.9", "0.01", "0.25"])
    if kind == "half":
        m = "0.5"
    if kind == "whole":
        m = rng.choice(["1", "0.99"])
    out.append("%d %d %d %s %s" % (k, D, Q, m, rng.choice(["0.00001", "0.001", "0.1", "1"])))
    base = [rng.uniform(-60, 60) for _ in range(D)]
    wide = [rng.choice([0.2, 2, 15]) for _ in range(D)]


    def row(still):
        return " ".join("%.2f" % max(-100, min(100, b + (0 if still else rng.gauss(0, 1) * w))) for b, w in zip(base, wide))


    for i in range(k):
        n = {"full": [20, 100][seed % 2], "pairs": 2}.get(kind) or rng.randint(2, 6)
        still = kind == "still" and rng.random() < 0.6
        out.append(str(n))
        out += [row(still) for _ in range(n)]
        base = [max(-90, min(90, b + rng.uniform(-3, 3))) for b in base]
    out += [row(False) for _ in range(Q)]
print("\n".join(out))
