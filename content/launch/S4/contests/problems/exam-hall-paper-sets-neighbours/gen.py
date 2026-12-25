import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
V = 10**9
print(t)
for _ in range(t):
    if kind == "small":
        r, c, k = rng.randint(1, 7), rng.randint(1, 7), rng.randint(1, 8)
    elif kind == "one_set":
        r, c, k = rng.randint(1, 8), rng.randint(1, 8), 1
    elif kind == "divides":
        k = rng.randint(1, 4)
        r, c = rng.randint(1, 8), k * rng.randint(1, 3)
    elif kind == "near":
        k = rng.randint(2, 5)
        r, c = rng.randint(1, 6), max(1, k * rng.randint(1, 2) + rng.choice([-1, 1]))
    elif kind == "line":
        r, c, k = rng.choice([(1, rng.randint(1, 9), rng.randint(1, 3)), (rng.randint(1, 9), 1, rng.randint(1, 3))])
    elif kind == "huge":
        k = rng.choice([1, 2, rng.randint(1, V), rng.randint(1, 1000)])
        c = rng.randint(1, V)
        if rng.random() < 0.6:
            c = k * rng.randint(1, V // k)
        r = rng.randint(1, V)
    elif kind == "max":
        r, c = V - rng.randint(0, 2), V - rng.randint(0, 2)
        k = rng.choice([1, 2, 5, c, c - 1, V])
    print(r, c, k)
