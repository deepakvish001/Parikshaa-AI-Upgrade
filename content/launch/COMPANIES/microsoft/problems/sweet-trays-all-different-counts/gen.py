import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n >= 100
top = 10**9 if big else 5
count = [rng.randint(1, top) for _ in range(n)]
price = [rng.randint(1, 10**4 if big else 9) for _ in range(n)]
if kind == "same":
    v = n if big else rng.randint(1, 5)
    count = [v] * n
elif kind == "few":
    count = [rng.randint(1, 50 if big else 2) for _ in range(n)]
    if big:
        price = [rng.randint(9000, 10**4) for _ in range(n)]
elif kind == "distinct":
    count = list(range(1, n + 1))
    rng.shuffle(count)
elif kind == "huge":
    count = [10**9] * n if big else [5] * n
    price = [10**4] * n
elif kind == "cheapbig":
    count = [(n if big else 5) - (i % 2) for i in range(n)]
    price = [1 if i % 2 == 0 else (10**4 if big else 9) for i in range(n)]
elif kind == "clusters":
    bases = [10**9, 10**6, 1000] if big else [5, 2, 1]
    count = [rng.choice(bases) for _ in range(n)]
elif kind == "flat":
    price = [1] * n
    count = [rng.randint(1, max(1, n // 3)) for _ in range(n)]
print(n)
print(*count)
print(*price)
