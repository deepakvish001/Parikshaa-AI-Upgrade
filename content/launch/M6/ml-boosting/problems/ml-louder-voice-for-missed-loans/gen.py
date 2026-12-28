import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, rounds, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    k = rounds if full else rng.randint(1, rounds)
    y = [rng.choice([1, -1]) for _ in range(m)]
    rows = []
    for j in range(k):
        p = rng.uniform(0.55, 0.8) if full else rng.choice([0.2, 0.5, 0.7, 0.9])
        if kind == "sure":
            p = rng.choice([0, 0, 1, 1, 0.7])
        row = [v if rng.random() < p else -v for v in y]
        if kind == "same" and rows and rng.random() < 0.6:
            row = list(rng.choice(rows))
            if rng.random() < 0.5:
                row = [-v for v in row]
        if kind == "flat":
            row = [rng.choice([1, -1])] * m
        if kind == "one":
            row = list(y)
            i = rng.randrange(m)
            row[i] = -row[i]
        rows.append(row)
    out.append("%d %d" % (m, k))
    out.append(" ".join(map(str, y)))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
