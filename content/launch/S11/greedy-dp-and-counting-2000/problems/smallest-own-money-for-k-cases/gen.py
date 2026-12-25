import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
big = 10**9
print(n, k)
for i in range(n):
    if kind == "random":
        f, g = rng.randint(1, 30), rng.randint(0, 30)
    elif kind == "gain":
        f = rng.randint(1, 30)
        g = f + rng.randint(0, 10)
    elif kind == "loss":
        f = rng.randint(5, 40)
        g = rng.randint(0, f - 1)
    elif kind == "even":
        f = g = rng.randint(1, 20)
    elif kind == "two":
        f, g = rng.choice([(10, 2), (3, 4), (20, 19), (5, 0)])
    elif kind == "zero":
        f, g = rng.randint(1, 20), 0
    elif kind == "mixed":
        if rng.random() < 0.5:
            f = rng.randint(1, 10)
            g = f + rng.randint(0, 3)
        else:
            f = rng.randint(10, 60)
            g = rng.randint(f // 2, f - 1)
    elif kind == "huge":
        f, g = rng.randint(big // 2, big), rng.randint(0, big // 3)
    elif kind == "hugemix":
        f, g = rng.randint(1, big), rng.randint(0, big)
    elif kind == "near":
        f = rng.randint(big - 1000, big)
        g = f + rng.randint(-5, 2)
        g = max(0, min(big, g))
    elif kind == "trap":
        if i % 2 == 0:
            f = rng.randint(1, 5)
            g = 0
        else:
            f = rng.randint(50, 60)
            g = f - rng.randint(1, 4)
    print(f, g)
