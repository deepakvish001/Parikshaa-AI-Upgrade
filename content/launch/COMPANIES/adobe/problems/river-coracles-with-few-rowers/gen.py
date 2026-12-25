import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
limit = rng.randint(8, 20)
weight = arr(n, 1, limit - 1)
rows = arr(n, 0, 1)
if kind == "mostrow":
    rows = [0 if rng.random() < 0.3 else 1 for _ in range(n)]
elif kind == "tight":
    weight = [rng.randint(1, 9) for _ in range(n)]
    limit = 10
elif kind == "pairs":
    limit = 100
    weight, rows = [], []
    for _ in range(n // 2):
        a = rng.randint(1, 99)
        weight += [a, 100 - a]
        rows += [1, 0]
    while len(weight) < n:
        weight.append(rng.randint(1, 100))
        rows.append(1)
elif kind == "norow":
    rows = [0] * n
elif kind == "allrow":
    rows = [1] * n
elif kind == "half":
    rows = [i % 2 for i in range(n)]
    weight = [rng.randint(1, limit // 2) for _ in range(n)]
elif kind == "equal":
    weight = [5] * n
    limit = rng.choice([9, 10])
    rows = [0 if i < n // 2 else 1 for i in range(n)]
elif kind == "heavyrow":
    weight = [limit - 1 if rows[i] else rng.randint(1, 3) for i in range(n)]
elif kind == "light":
    limit = 10**9
    rows = [i % 2 for i in range(n)]
    weight = [rng.randint(1, 10**8) for _ in range(n)]
elif kind == "big":
    limit = 10**9
    rows = [0 if rng.random() < 0.4 else 1 for _ in range(n)]
    weight = [rng.randint(1, 5 * 10**8) for _ in range(n)]
order = list(range(n))
rng.shuffle(order)
print(n, limit)
print(*[weight[i] for i in order])
print(*[rows[i] for i in order])
