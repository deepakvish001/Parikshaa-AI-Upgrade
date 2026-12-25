import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, hi = A[1], A[2], A[3]
k = rng.randint(1, max(1, n // 2))
c = rng.randint(0, max(1, hi // 5))
if kind == "flat":
    c = 0
    price = [rng.randint(1, 3) for _ in range(n)]
elif kind == "line":
    c = rng.randint(0, 2)
    price = [1 + i * c for i in range(n)]
    for _ in range(min(3, n)):
        j = rng.randrange(n)
        price[j] += rng.randint(0, 3)
elif kind == "down":
    price = sorted((rng.randint(1, hi) for _ in range(n)), reverse=True)
elif kind == "up":
    k = rng.randint(1, 3)
    c = rng.randint(0, 1)
    price = sorted(rng.randint(1, hi) for _ in range(n))
elif kind == "huge":
    c = rng.randint(30000, 100000)
    k = 1
    price = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "nowait":
    k = 1
    c = rng.randint(0, 2)
    price = [rng.randint(1, 8) for _ in range(n)]
elif kind == "long":
    k = n // 2
    c = 1
    price = [rng.randint(1, hi) for _ in range(n)]
else:
    price = [rng.randint(1, hi) for _ in range(n)]
print(n, k, c)
print(*price)
