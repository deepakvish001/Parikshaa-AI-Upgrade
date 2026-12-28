import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    mm = m if kind == "full" else rng.randint(1, m)
    if kind == "full":
        total = 50000
        rules = (12, 200, 60, 0.01)
    else:
        total = rng.randint(4, 40)
        rules = (rng.randint(0, 5), rng.randint(1, 12), rng.randint(1, 6), rng.choice([0, 0.05, 0.125, 0.25, 1]))
    if kind == "fall":
        rules = (50, 1, 1, rng.choice([0.1, 0.125, 0.25, 0.5]))
        total = rng.choice([10, 16, 20])
    out.append("%d %d %d %d %d %.4f" % ((mm, total) + rules))
    for _ in range(mm):
        n = min(total, max(2, int(rng.random() ** 3 * total))) if kind == "full" else rng.randint(2, total)
        nl = rng.randint(1, n - 1)
        if kind == "full":
            mixes = [rng.randint(0, 300000) / 10000 if rng.random() > 0.1 else 0 for _ in range(3)]
            mixes[1], mixes[2] = mixes[1] * 0.9, mixes[2] * 0.9
        else:
            mixes = [rng.choice([0, 0.25, 0.5, 0.75, 1, 1.5, 2]) for _ in range(3)]
            if kind == "fall":
                mixes[0] = rng.choice([0.5, 1, 1.5])
                mixes[1], mixes[2] = rng.choice([0, 0.5]), rng.choice([0, 0.5])
        if mixes[0] == 0:
            mixes = [0, 0, 0]
        out.append("%d %d %d %.4f %.4f %.4f" % (rng.randint(0, 14 if kind == "full" else 5), n, nl, *mixes))
print("\n".join(out))
