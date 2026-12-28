import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "town", "piles") else rng.randint(2, n)
    d = 4 if kind == "full" else 2 if kind in ("town", "piles") else rng.randint(1, 3)
    k = 20 if kind in ("full", "town") else 7 if kind == "piles" else rng.randint(1, m - 1)
    if kind == "town":
        mids = [(0, 0, 60), (4000, 3000, 900), (-5000, 2000, 300)]
        rows = []
        for _ in range(m):
            a, b, s = rng.choice(mids)
            rows.append([round(rng.gauss(a, s)), round(rng.gauss(b, s))] if rng.random() < 0.98 else [rng.randint(-9000, 9000) for _ in range(2)])
    elif kind == "piles":
        rows = [[rng.randint(0, 20) * 100, rng.randint(0, 20) * 100] for _ in range(m)]
    elif kind == "grid":
        k = rng.randint(1, min(4, m - 1))
        rows = [[rng.randint(0, 3) for _ in range(d)] for _ in range(m)]
    elif kind == "two":
        k = rng.randint(1, min(4, m - 1))
        rows = [[rng.randint(0, 6) for _ in range(d)] if rng.random() < 0.5 else [rng.randint(100, 300) for _ in range(d)] for _ in range(m)]
    else:
        rows = [[rng.randint(-10000, 10000) for _ in range(d)] for _ in range(m)]
    out.append("%d %d %d" % (m, d, k))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
