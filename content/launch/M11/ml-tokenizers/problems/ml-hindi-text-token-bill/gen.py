import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = k if kind == "full" else rng.randint(1, k)
    b = m if kind in ("full", "long") else rng.randint(1, m)
    extra = 0 if kind == "bare" else rng.randint(1, 100)
    top = 5000 if kind in ("full", "long") else 60
    letters, tokens = [], []
    for i in range(a):
        rate = rng.choice([0.25, 0.4, 0.9, 1.6, 3.0])
        row, own = [], []
        for j in range(b):
            n = rng.randint(1, rng.choice([5, top]))
            if kind == "holes" and rng.random() < 0.4:
                n = 0
            row.append(n)
            own.append(0 if n == 0 else max(1, min(20000, round(n * rate * rng.uniform(0.7, 1.3)))))
        if sum(row) == 0:
            row[0], own[0] = 7, 3
        letters.append(row)
        tokens.append(own)
    out.append("%d %d %d %d %.2f" % (a, b, extra, rng.choice([1000, 25000, 365000, 1000000]), rng.uniform(10, 2000)))
    out += [" ".join(map(str, r)) for r in letters + tokens]
print("\n".join(out))
