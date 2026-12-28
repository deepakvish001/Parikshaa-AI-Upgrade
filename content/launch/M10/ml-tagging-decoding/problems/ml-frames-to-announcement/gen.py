import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    K = k if kind == "full" else rng.randint(2, k)
    T = n if kind in ("full", "loud") else rng.randint(1, n)
    blank = rng.randrange(K)
    out.append("%d %d %d" % (T, K, blank))
    last = blank
    for i in range(T):
        r = rng.random()
        if r < 0.35:
            last = blank
        elif r < 0.65:
            last = rng.randrange(K)
        if kind == "tie":
            row = [float(rng.randint(0, 2)) for _ in range(K)]
        else:
            row = [rng.uniform(-2, 2) for _ in range(K)]
            row[last] += rng.uniform(0, 5)
            if kind == "loud":
                base = rng.choice([-4500, 0, 900, 4500])
                row = [x + base for x in row]
        out.append(" ".join("%.2f" % x for x in row))
print("\n".join(out))
