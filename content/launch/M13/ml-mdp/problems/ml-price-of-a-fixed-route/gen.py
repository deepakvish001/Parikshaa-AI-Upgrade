import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def chances(size, dense):
    w = [rng.randint(1, 50) if rng.random() < dense else 0 for _ in range(size)]
    w[rng.randrange(size)] += 1
    row = [x * 10000 // sum(w) for x in w]
    row[w.index(max(w))] += 10000 - sum(row)
    return row


out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "path", "slow")
    S = n if fixed else rng.randint(1, n)
    K = m if fixed else rng.randint(1, m)
    C = q if fixed else rng.randint(1, q)
    g = rng.choice([0.0, 0.5, 0.9, 0.95, round(rng.uniform(0, 0.95), 4)])
    if kind in ("one", "path"):
        g = 1.0
    if kind == "full":
        g = 0.999
    if kind == "slow":
        g = 0.99999
    end = [1 if rng.random() < {"none": 0, "slow": 0, "full": 0.02}.get(kind, 0.3) else 0 for _ in range(S)]
    place = list(range(S))
    rng.shuffle(place)
    if kind == "path":
        end = [0] * S
    if kind in ("one", "path"):
        end[place[0]] = 1
    out.append("%d %d %d %.6f" % (S, K, C, g))
    out.append(" ".join(map(str, end)))
    for _ in range(S):
        out.append(" ".join("%.4f" % (x / 10000) for x in chances(K, 0.7)))
    at = {s: i for i, s in enumerate(place)}
    for s in range(S):
        for _ in range(K):
            row = chances(S, 1 if kind == "full" else 0.5)
            if kind == "one":
                row = [x * 9 // 10 for x in row]
                row[place[0]] += 10000 - sum(row)
            if kind == "path" and end[s] == 0:
                row = [0] * S
                up = rng.randint(4900, 5100)
                row[place[min(S - 1, at[s] + 1)]] += up
                row[place[at[s] - 1]] += 10000 - up
            out.append(" ".join("%.4f" % (x / 10000) for x in row))
    hi = 20 if kind == "full" else 6
    for _ in range(S * K):
        out.append(" ".join(str(rng.randint(-hi, hi)) for _ in range(C)))
print("\n".join(out))
