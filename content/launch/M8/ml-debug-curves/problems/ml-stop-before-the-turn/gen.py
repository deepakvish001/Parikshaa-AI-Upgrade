import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "slow_full") else rng.randint(1, n)
    turn = rng.uniform(0.2, 0.9) * m
    top = rng.randint(200, 2000)
    noise = {"smooth": 0, "few": 0}.get(kind, rng.choice([5, 20, 60]))
    gain = rng.choice([0, 0, 1, 4, 16, 64])
    patience = rng.randint(1, max(1, min(m, 8)))
    train, val = [], []
    for e in range(m):
        base = top * (1 - 0.8 * e / max(1, m))
        train.append(max(0, int(base * 0.9)))
        v = base + (0 if e < turn else (e - turn) * top * 1.6 / m)
        val.append(max(0, int(v + rng.uniform(-noise, noise))))
    if kind == "few":
        val = [rng.choice([64, 80, 96, 128]) for _ in range(m)]
        gain = rng.choice([0, 0, 16, 32])
        patience = rng.randint(1, 4)
    if kind in ("slow", "slow_full"):
        step = rng.randint(1, 3) if kind == "slow" else 1
        val = [max(0, 60000 - e * step + rng.randint(-1, 1)) for e in range(m)]
        gain = rng.choice([3, 5, 8, 13])
        patience = rng.randint(4, 20) if kind == "slow" else 30
    if kind == "full":
        patience = 400
        gain = 1
    out.append("%d %d %.8f" % (m, patience, gain / 64))
    out.append(" ".join("%.8f" % (v / 64) for v in train))
    out.append(" ".join("%.8f" % (v / 64) for v in val))
print("\n".join(out))
