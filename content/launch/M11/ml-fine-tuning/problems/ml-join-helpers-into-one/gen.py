import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, count, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    k = count if full else rng.randint(1, count)
    n = d if full else rng.randint(1, d)
    far = {"tie": 2, "small": 3}.get(kind, 90 if not full else 40000)
    keep = rng.randint(5, 60) if full else rng.choice([1, 10, 25, 34, 50, 67, 100, rng.randint(1, 100)])
    if kind == "even":
        tickets = [1] * k
    else:
        tickets = [rng.randint(1, 1000000 if full else 6) for _ in range(k)]
    base = [rng.randint(-60000, 60000) if full else rng.randint(-50, 50) for _ in range(n)]
    way = [rng.choice([-1, 1]) for _ in range(n)]
    rows = []
    for _ in range(k):
        row = []
        for j in range(n):
            size = rng.randint(0, far)
            if rng.random() < 0.6:
                size = size // 10 if far > 10 else size // 2
            row.append(base[j] + (way[j] if rng.random() < 0.65 else -way[j]) * size)
        rows.append(row)
    if kind == "even" and k > 1:
        for j in range(n):
            if rng.random() < 0.5:
                rows[1][j] = 2 * base[j] - rows[0][j]
    out.append("%d %d %d %.2f" % (k, n, keep, rng.choice([1, 0.5, 1.5, 2, 0.01, 5])))
    out.append(" ".join(map(str, tickets)))
    out += [" ".join(map(str, row)) for row in [base] + rows]
print("\n".join(out))
