import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
WORDS = ["drop", "mean", "median", "flag"]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "skew")
    m = n if big else rng.randint(1, n)
    w = c if big else rng.randint(1, c)
    policy = [WORDS[j % 4] for j in range(w)] if big else [rng.choice(WORDS) for _ in range(w)]
    if big:
        rng.shuffle(policy)
    if kind == "nodrop":
        policy = [rng.choice(WORDS[1:]) for _ in range(w)]
    if kind == "flags":
        policy = [rng.choice(["flag", "flag", "drop"]) for _ in range(w)]
    share = 0.12 if big else (0.75 if kind == "holes" else rng.choice([0.15, 0.4]))
    out += ["%d %d" % (m, w), " ".join(policy)]
    for _ in range(m):
        row = []
        lost = False
        for p in policy:
            gone = rng.random() < share
            if gone:
                row.append("nan")
                lost = lost or p == "drop"
            else:
                top = 1000000 if big else rng.choice([900, 5000])
                row.append("%.2f" % (rng.randint(-top // 4, top) / 100))
        if kind == "skew" and lost:
            row = [x if x == "nan" else "%.2f" % (rng.randint(900000, 1000000) / 100) for x in row]
        out.append(" ".join(row))
print("\n".join(out))
