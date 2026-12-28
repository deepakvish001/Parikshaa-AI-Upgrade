import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "few") else rng.randint(1, n)
    steps = {"full": 10000, "few": 20, "tie": rng.choice([1, 2, 3])}.get(kind, rng.choice([5, 10, 100]))
    share = 0.5 if kind in ("few", "tie") else rng.choice([0.1, 0.3, 0.5])
    scores, fraud = [], []
    for _ in range(m):
        f = 1 if rng.random() < share else 0
        if kind == "one":
            f = m % 2
        if kind == "back":
            v = rng.gauss(0.3 if f else 0.7, 0.2)
        else:
            v = rng.gauss(0.6 if f else 0.4, 0.2)
        v = min(1.0, max(0.0, v))
        scores.append("%.4f" % (round(v * steps) / steps))
        fraud.append(str(f))
    out += [str(m), " ".join(scores), " ".join(fraud)]
print("\n".join(out))
