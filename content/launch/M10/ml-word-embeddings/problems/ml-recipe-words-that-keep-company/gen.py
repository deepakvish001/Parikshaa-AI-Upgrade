import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, W, K, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    w, k = (W, K) if kind == "full" else (rng.randint(1, W), rng.randint(1, K))
    alpha = 1 if kind == "one" else rng.choice([0.1, 0.25, 0.5, 0.75, 0.9])
    top = 1000000 if kind == "big" else rng.choice([1, 5, 30])
    empty = 0.7 if kind in ("sparse", "full") else 0.25
    C = [[0 if rng.random() < empty else int(top * rng.random() ** 3) + 1 for _ in range(k)] for _ in range(w)]
    C = [[min(x, 1000000) for x in r] for r in C]
    if kind == "sparse":
        for _ in range(2):
            C[rng.randint(0, w - 1)] = [0] * k
            j = rng.randint(0, k - 1)
            for r in C:
                r[j] = 0
    out.append("%d %d %s" % (w, k, alpha))
    out += [" ".join(map(str, r)) for r in C]
print("\n".join(out))
