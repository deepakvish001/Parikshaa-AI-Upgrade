import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
pairs = []
if kind == "none":
    w = [rng.randint(1, big if n < 70000 else 10**6) for _ in range(n)]
elif kind == "same":
    x = rng.randint(1, big)
    w = [x % 1000000 + 1] * n
    pairs = [(rng.randint(1, n - 1), n) for _ in range(min(n, 3))]
elif kind == "few":
    w = [rng.randint(1, 4) for _ in range(n)]
    for _ in range(rng.randint(0, 2)):
        pairs.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "near":
    w = rng.sample(range(1, max(3 * n, 10)), n)
    order = sorted(range(n), key=lambda i: w[i])
    for k in range(n - 1):
        if rng.random() < 0.6:
            p = [order[k] + 1, order[k + 1] + 1]
            rng.shuffle(p)
            pairs.append(tuple(p))
elif kind == "ends":
    w = [big - i for i in range(n)] if n < 70000 else [n - i for i in range(n)]
    pairs = [(1, n)]
elif kind == "distinct":
    w = rng.sample(range(1, 10 * n), n)
else:
    w = [rng.randint(1, max(2, n // 2)) for _ in range(n)]
    for _ in range(rng.randint(0, n)):
        pairs.append(tuple(rng.sample(range(1, n + 1), 2)))
if kind == "distinct":
    order = sorted(range(n), key=lambda i: w[i])
    while len(pairs) < n // 3 and n > 3:
        k = rng.randrange(n - 3)
        pairs.append((order[k + 2] + 1, order[k] + 1))
print(n, len(pairs))
print(*w)
for u, v in pairs:
    print(u, v)
