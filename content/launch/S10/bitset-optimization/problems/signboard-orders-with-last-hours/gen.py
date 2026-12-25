import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 30 if n <= 20 else 10**6
orders = []
if kind == "random":
    for _ in range(n):
        d = rng.randint(1, top)
        orders.append((rng.randint(1, max(1, d // (2 if n <= 20 else 50))), d))
elif kind == "loose":
    for _ in range(n):
        d = rng.randint(top // 2, top)
        orders.append((rng.randint(1, max(1, 3 * top // n)), d))
elif kind == "same":
    for _ in range(n):
        orders.append((rng.randint(1, max(1, top // 3)), top))
elif kind == "none":
    for _ in range(n):
        d = rng.randint(1, top - 1)
        orders.append((rng.randint(d + 1, top), d))
elif kind == "even":
    for i in range(n):
        t = 2 * rng.randint(1, max(1, top // (n * 2)))
        orders.append((t, top - 1 if rng.random() < 0.7 else rng.randint(1, top)))
elif kind == "tight":
    step = top // n
    for i in range(1, n + 1):
        orders.append((rng.randint(1, 2 * step), i * step))
    rng.shuffle(orders)
else:
    for _ in range(n):
        d = top - rng.randint(0, 5)
        orders.append((rng.randint(max(1, top // 20), max(1, top // 8)), d))
    orders.sort(key=lambda o: -o[1])
print(n)
for o in orders:
    print(*o)
