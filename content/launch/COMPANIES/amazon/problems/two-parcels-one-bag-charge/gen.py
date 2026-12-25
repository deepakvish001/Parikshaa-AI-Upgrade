import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "random"
n = A[1]
limit = rng.randint(5, 30) if n <= 20 else 10**9
if kind == "equal":
    x = rng.randint(1, limit)
    w = [x] * n
elif kind == "half":
    h = limit // 2
    w = [max(1, min(limit, h + rng.randint(-1, 1))) for _ in range(n)]
elif kind == "two":
    a, b = rng.randint(1, limit), rng.randint(1, limit)
    w = [rng.choice([a, b]) for _ in range(n)]
elif kind == "complement":
    w = []
    while len(w) < n:
        x = rng.randint(1, limit - 1)
        w += [x, limit - x]
    w = w[:n]
    rng.shuffle(w)
elif kind == "big":
    limit = 10**9
    w = [rng.randint(limit // 2 + 1, limit) for _ in range(n)]
elif kind == "allfit":
    limit = 10**9
    w = [rng.randint(limit // 4, limit // 2) for _ in range(n)]
else:
    w = [rng.randint(1, limit) for _ in range(n)]
print(n, limit)
print(*w)
