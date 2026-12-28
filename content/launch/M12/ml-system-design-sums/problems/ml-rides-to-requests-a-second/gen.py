import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = k if kind == "full" else rng.randint(1, k)
    big = kind == "full"
    users = rng.randint(10 ** 8, 10 ** 9) if big else rng.randint(1000, 3000000)
    days = rng.randint(1, 3650) if big else rng.randint(1, 60)
    out.append("%d %d %d %d" % (m, users, rng.randint(1, 5), days))
    for _ in range(m):
        row = [rng.randint(0, 30) for _ in range(24)]
        if kind == "apart" or (kind == "mix" and rng.random() < 0.4):
            row = [0] * 24
            row[rng.randrange(24)] = rng.randint(1, 900)
            row[rng.randrange(24)] += rng.randint(0, 5)
        if kind == "quiet" and rng.random() < 0.6:
            row = [0] * 24
        keep = rng.choice([0, 1, 7, 30, 90, 3650]) if kind != "young" else days + rng.randint(1, 300)
        calls = rng.randint(1, 50000 if big else 3000) / 100
        out.append("%.2f %d %d " % (calls, rng.randint(1, 1000000 if big else 5000), keep) + " ".join(map(str, row)))
print("\n".join(out))
