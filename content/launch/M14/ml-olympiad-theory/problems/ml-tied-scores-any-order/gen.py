import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = n0 if kind in ("one", "pairs", "full") else rng.randint(1, n0)
    size, left = [], n
    while left > 0:
        if kind == "one":
            size.append(left)
        elif kind == "pairs":
            size.append(min(left, 2))
        elif kind == "full":
            size.append(min(left, rng.choice([1, 3, 50, 2000, 20000])))
        else:
            size.append(rng.randint(1, left))
        left -= size[-1]
    share = rng.random()
    hits = []
    for q in size:
        if kind == "rare":
            hits.append(1 if rng.random() < 0.4 else 0)
        elif kind == "dense":
            hits.append(q - (1 if rng.random() < 0.6 else 0))
        elif q > 60:
            hits.append(min(q, int(q * share * rng.random())))
        else:
            hits.append(sum(1 for _ in range(q) if rng.random() < share))
        if n > 1000:
            share *= 0.9999
    out += [str(len(size)), " ".join(map(str, size)), " ".join(map(str, hits))]
print("\n".join(out))
