import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def peak_of(rows):
    best = total = 0
    for i, (h, r) in enumerate(sorted(rows, key=lambda x: -x[1])):
        total += h
        best = max(best, total + (i + 1) * r)
    return best


seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "short", "long")
    m = n if big else rng.randint(1, n)
    k = rng.randint(0, m - 1)
    if kind == "none":
        k = 0
    if big:
        k = m // 3
    hi = 100000 if big else rng.choice([2, 5, 12])
    far = 100000 if big else rng.choice([1, 3, 12])
    rows = [(rng.randint(1, hi), rng.randint(1, far)) for _ in range(m)]
    if kind == "short":
        rows = [(rng.randint(1, 50), rng.choice([1, 2, 3, 99999, 100000])) for _ in range(m)]
    if kind == "long":
        k = 1
        rows = [(1, 100000 - i % 7) for i in range(m)]
    if kind == "flat":
        rows = [(rng.randint(1, 3), rng.choice([2, 4])) for _ in range(m)]
    upto = rng.randint(k, m)
    if big:
        upto = m - rng.randint(1, 9)
    limit = peak_of(rows[:upto]) + rng.choice([-1, 0, 0, 0, 1])
    if kind == "over" and k:
        limit = peak_of(rows[:k]) - 1
    out.append("%d %d %d" % (k, m - k, max(1, limit)))
    out += ["%d %d" % r for r in rows]
print("\n".join(out))
