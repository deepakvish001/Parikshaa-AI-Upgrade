import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def chances(size):
    if kind == "sure":
        row = [0] * size
        row[rng.randrange(size)] = 10000
        return row
    w = [rng.randint(1, 50) if kind == "full" or rng.random() < 0.6 else 0 for _ in range(size)]
    if sum(w) == 0:
        w[rng.randrange(size)] = 1
    row = [x * 10000 // sum(w) for x in w]
    row[w.index(max(w))] += 10000 - sum(row)
    return row


out = [str(t)]
for _ in range(t):
    S = n if kind == "full" else rng.randint(1, n)
    K = m if kind == "full" else rng.randint(1, m)
    g = {"zero": 0.0, "one": 1.0}.get(kind, rng.choice([0.5, 0.9, 0.99, round(rng.random(), 4)]))
    q = {"allhome": 1.0, "nohome": 0.0}.get(kind, 0.3)
    out.append("%d %d %.4f" % (S, K, g))
    out.append(" ".join("1" if rng.random() < q else "0" for _ in range(S)))
    top = 1000 if kind == "full" else 20
    out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(S)))
    for _ in range(S * K):
        out.append(" ".join("%.4f" % (x / 10000) for x in chances(S)))
    hi = 100 if kind == "full" else 9
    for _ in range(S * K):
        out.append(" ".join(str(rng.randint(-hi, hi)) for _ in range(S)))
print("\n".join(out))
