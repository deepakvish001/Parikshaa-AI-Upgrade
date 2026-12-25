import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, t, kind = A[1], A[2], A[3], A[4]
top = 9
if kind == "blank":
    colour = [0] * n
elif kind == "painted":
    colour = [rng.randint(1, m) for _ in range(n)]
    t = sum(1 for i in range(n) if i == 0 or colour[i] != colour[i - 1])
    if rng.random() < 0.3:
        t = max(1, t - 1)
elif kind == "few":
    colour = [rng.randint(1, m) if rng.random() < 0.2 else 0 for _ in range(n)]
elif kind == "many":
    colour = [rng.randint(1, m) if rng.random() < 0.6 else 0 for _ in range(n)]
else:
    colour = [rng.randint(1, m) if rng.random() < 0.35 else 0 for _ in range(n)]
if kind == "big":
    colour = [0] * n
    top = 10**6
cost = [[rng.randint(1, top) for _ in range(m)] for _ in range(n)]
if kind == "big":
    cost = [[10**6 - rng.randint(0, 50) for _ in range(m)] for _ in range(n)]
if kind == "trap":
    cost = [[1 if c == i % m else rng.randint(2, 30) for c in range(m)] for i in range(n)]
    colour = [0] * n
print(n, m, t)
print(*colour)
for row in cost:
    print(*row)
