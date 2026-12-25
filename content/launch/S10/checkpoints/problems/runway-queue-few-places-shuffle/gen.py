import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, a, b, kind = A[1], A[2], A[3], A[4], A[5]
print(n, c, a, b)
for x in range(c):
    if kind == "flat":
        row = [5] * c
    elif kind == "batch":
        row = [1 if y == x else 20 for y in range(c)]
    elif kind == "uneven":
        row = [rng.choice([1, 2, 30, 1000]) for y in range(c)]
    elif kind == "big":
        row = [rng.randint(900, 1000) for y in range(c)]
    else:
        row = [rng.randint(1, 12) for y in range(c)]
    print(*row)
time = 0
for i in range(n):
    if kind == "big":
        ready = 0 if i % 3 else 10**6 - rng.randint(0, 1000)
        ready = min(ready, i * 900)
    elif kind == "batch":
        ready = 0
    elif kind == "late":
        time += rng.randint(0, 15)
        ready = rng.randint(max(0, time - 25), time)
    else:
        ready = rng.randint(0, 6 * (i % 4))
    t = (i % c) + 1 if kind == "batch" and rng.random() < 0.7 else rng.randint(1, c)
    print(ready, t)
