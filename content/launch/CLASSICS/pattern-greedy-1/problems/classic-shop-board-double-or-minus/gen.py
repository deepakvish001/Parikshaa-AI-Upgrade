import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    x, y = rng.randint(1, 40), rng.randint(1, 40)
elif kind == "up":
    x = rng.randint(1, 8)
    y = rng.randint(x + 1, 120)
elif kind == "down":
    y = rng.randint(1, 30)
    x = rng.randint(y, 60)
elif kind == "power":
    x = rng.randint(1, 5)
    y = max(1, x * 2 ** rng.randint(1, 5) + rng.randint(-2, 2))
elif kind == "large":
    x, y = rng.randint(1, 10**9), rng.randint(1, 10**9)
elif kind == "tiny_x":
    x, y = rng.randint(1, 3), rng.randint(10**8, 10**9)
elif kind == "odd":
    x, y = 1, 2 ** 29 + 1 + 2 * rng.randint(0, 5)
elif kind == "fall":
    x, y = 10**9, rng.randint(1, 5)
elif kind == "near":
    x = rng.randint(4 * 10**8, 5 * 10**8)
    y = 2 * x - rng.randint(1, 3)
print(x, y)
