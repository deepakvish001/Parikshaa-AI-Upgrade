import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
limit = 200000
if kind == "random":
    top = 9 if n <= 20 else 400
    a = [rng.randint(1, top) for _ in range(n)]
    pick = [x for x in a if rng.random() < 0.5]
    w = max(1, min(sum(pick), limit))
elif kind == "anyw":
    a = [rng.randint(1, 12) for _ in range(n)]
    w = rng.randint(1, sum(a) + 1)
elif kind == "nearall":
    top = 9 if n <= 20 else 190
    a = [rng.randint(1, top) for _ in range(n)]
    w = max(1, min(limit, sum(a) - rng.choice(a) - rng.randint(0, 2)))
elif kind == "bigone":
    small = [1 if n > 20 else rng.randint(1, 3) for _ in range(n - 3)]
    k = rng.randint(40, 90) if n > 20 else rng.randint(4, 8)
    a = small + [k * 1000 + 7, k, k] if n > 20 else small + [k + 10, k, k]
    rng.shuffle(a)
    w = max(a) + sum(small) // 2
elif kind == "even":
    a = [2 * rng.randint(1, 100 if n > 20 else 5) for _ in range(n)]
    w = min(limit, sum(a) // 2) | 1
elif kind == "large":
    a = [rng.randint(limit // 100, limit // 20) for _ in range(n)]
    w = sum(rng.sample(a, 10))
    w = min(w, limit)
elif kind == "all":
    a = [rng.randint(1, 90 if n > 20 else 9) for _ in range(n)]
    w = sum(a)
elif kind == "twins":
    v = 3 if n <= 20 else 97
    a = [v] * n
    w = v * rng.randint(1, n)
else:
    a = [2 * rng.randint(20, 90) for _ in range(n - 3)]
    base = sum(a[: len(a) // 2])
    a += [1, 2000 + 1, 2000 + 1]
    w = min(limit, base + 1)
print(n, w)
print(*a)
