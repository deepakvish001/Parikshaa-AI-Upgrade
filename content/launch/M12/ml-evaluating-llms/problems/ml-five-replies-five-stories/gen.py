import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, r, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "chain", "even") and q > 100
    m = q if big else rng.randint(1, q)
    k = r if big else rng.randint(1, r)
    line = rng.choice([0.5, 0.6, 0.75, 0.9])
    out.append("%d %d %.2f %d" % (m, k, line, rng.choice([50, 60, 75, 80, 90, 100])))
    for _ in range(m):
        stories = rng.randint(1, k)
        told = [rng.randrange(stories) for _ in range(k)]
        base = -rng.randint(800, 2500) if kind in ("deep", "chain") else -rng.randint(5, 60)
        if kind == "even":
            logs = [base] * k
        else:
            logs = [base + rng.gauss(0, 1.2) for _ in range(k)]
        logs = [min(0, x) for x in logs]
        spread = 1 - sum(max(0, told.count(c)) ** 2 for c in range(stories)) / k / k
        ok = 1 if rng.random() > 0.15 + 0.7 * spread else 0
        out.append("%d " % ok + " ".join("%.2f" % x for x in logs))
        for a in range(k):
            row = []
            for b in range(k):
                if a == b:
                    v = 1
                elif kind == "chain":
                    v = line if abs(told[a] - told[b]) <= 1 else 0.1
                elif told[a] == told[b]:
                    v = rng.uniform(line - 0.03, 1)
                else:
                    v = rng.choice([rng.uniform(0, line), rng.uniform(0, line), rng.uniform(line, 1)])
                row.append("%.2f" % min(1, max(0, v)))
            out.append(" ".join(row))
print("\n".join(out))
