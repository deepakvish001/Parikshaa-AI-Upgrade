import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
rows = []
for i in range(n):
    if kind == "small":
        x = rng.randint(1, 8)
        y = rng.randint(x + 1, 14)
    elif kind == "huge":
        x = rng.randint(10**9 - 5000, 10**9 - 3000)
        y = rng.randint(10**9 - 2000, 10**9)
    elif kind == "one_step":
        x = rng.randint(1, 1000) * k + 1
        y = x + 1
    elif kind == "no":
        x = rng.randint(1, 1000) * k
        y = x + k * rng.randint(1, 5)
        if i == 0:
            x += 1
            y += 1
    elif kind == "same_rest":
        x = rng.randint(0, 100) * k + 3
        y = x + k * rng.randint(1, 100)
    elif kind == "tight":
        x = rng.randint(1, 1000) * k
        y = x + 1
    else:
        x = rng.randint(1, 10**9 - 1)
        y = rng.randint(x + 1, 10**9)
    rows.append((x, y))
print(n, k)
for row in rows:
    print(*row)
