import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
cost = arr(n, 1, 20 if n <= 16 else 10**6)
rows = []
if kind == "random":
    rows = [arr(n, 0, 1) for _ in range(m)]
elif kind == "pairs":
    for _ in range(m):
        r = [0] * n
        r[rng.randrange(n)] = 1
        r[rng.randrange(n)] = 1
        rows.append(r)
elif kind == "triples":
    for _ in range(m):
        r = [0] * n
        for i in rng.sample(range(n), min(3, n)):
            r[i] = 1
        rows.append(r)
elif kind == "cycle":
    for k in range(m):
        r = [0] * n
        r[k % n] = 1
        r[(k + 1) % n] = 1
        rows.append(r)
elif kind == "chain":
    for k in range(m):
        r = [0] * n
        r[k % n] = 1
        r[(k + 1) % n] = 1
        rows.append(r)
    cost = sorted(cost, reverse=rng.random() < 0.5)
elif kind == "dependent":
    base = [arr(n, 0, 1) for _ in range(max(1, n // 3))]
    for _ in range(m):
        r = [0] * n
        for b in base:
            if rng.random() < 0.5:
                r = [x ^ y for x, y in zip(r, b)]
        rows.append(r)
elif kind == "equal":
    rows = [arr(n, 0, 1) for _ in range(m)]
    cost = [7] * n
elif kind == "blocks":
    for k in range(m):
        r = [0] * n
        s = 3 * rng.randrange(max(1, n // 3))
        for i in rng.sample(range(s, min(n, s + 3)), min(2, n - s)):
            r[i] = 1
        rows.append(r)
    for i in range(0, n - 2, 3):
        cost[i] = 1
        cost[i + 1] = 2
elif kind == "identity":
    rows = [[1 if i == k % n else 0 for i in range(n)] for k in range(m)]
print(n, m)
print(*cost)
for r in rows:
    print("".join(map(str, r)))
