import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    M = m if full else rng.randint(1, m)
    if kind == "tiny":
        lr, decay = rng.choice([("0.0001", "0.00000001"), ("0.001", "0.00000001"), ("0.01", "0.0000001"), ("10", "0.00000001")])
        steps = rng.choice([0, 1, 7, 300, 2000])
    elif kind == "huge":
        lr, decay = rng.choice([("0.1", "0.1"), ("0.5", "0.1"), ("1", "0.5"), ("0.05", "0.4")])
        steps = rng.choice([10 ** 18, 10 ** 12 + 1, 3000])
    elif kind == "slow":
        lr, decay = rng.choice([("0.1", "0.01"), ("0.01", "0.1"), ("1", "0.001")])
        steps = rng.choice([10 ** 18, 10 ** 15 + 7, 2500])
    elif full:
        lr, decay = ("0.1", "0.01") if kind == "full" else ("0.02", "0.05")
        steps = 10 ** 18 - 1
    else:
        lr = rng.choice(["0.01", "0.1", "0.5", "1"])
        decay = rng.choice(["0.0005", "0.01", "0.2", "0.5"])
        steps = rng.choice([1, 2, 3, 10, 60, 200])
    out.append("%d %s %s %d" % (M, lr, decay, steps))
    out.append(" ".join("%.2f" % (10 ** rng.uniform(-1.5, 2 if kind != "wide" else 3)) for _ in range(M)))
    out.append(" ".join("%.2f" % (10 ** rng.uniform(-1.5, 1.5)) for _ in range(M)))
print("\n".join(out))
