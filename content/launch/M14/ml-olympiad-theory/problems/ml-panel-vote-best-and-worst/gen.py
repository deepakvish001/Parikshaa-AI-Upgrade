import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = n0 if kind == "full" else rng.randint(1, n0)
    k = rng.randint(1, n)
    if kind == "odd":
        n = max(1, n - 1 + n % 2)
        k = (n + 1) // 2
    if kind == "stars":
        strong = rng.randint(0, k)
        p = [rng.uniform(0.8, 1) if i < strong else rng.uniform(0, 0.4) for i in range(n)]
        if rng.random() < 0.5:
            p = [1 - q for q in p]
            k = n - k + 1
    elif kind == "steps":
        p = [rng.choice([0, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 1]) for _ in range(n)]
    elif kind == "full":
        mid = rng.uniform(0.2, 0.8)
        p = [min(1, max(0, rng.gauss(mid, 0.25))) for _ in range(n)]
        k = min(n, max(1, int(n * (mid + rng.uniform(-0.05, 0.1)))))
    else:
        a = rng.uniform(0, 1)
        p = [rng.uniform(min(a, 0.7), 1) if rng.random() < 0.7 else rng.random() for _ in range(n)]
    rng.shuffle(p)
    out += ["%d %d" % (n, k), " ".join("%.6g" % round(q, 2 if n < 10 else 6) if q > 0.0001 else "0" for q in p)]
print("\n".join(out))
