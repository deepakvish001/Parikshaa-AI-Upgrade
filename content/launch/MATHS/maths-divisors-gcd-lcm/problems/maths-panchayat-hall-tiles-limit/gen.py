import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    print(rng.randint(1, 60), rng.randint(1, 60), rng.randint(1, 40))
elif kind == "common":
    g = rng.choice([12, 18, 24, 30, 36, 48, 60])
    print(g * rng.randint(1, 8), g * rng.randint(1, 8), rng.randint(1, g))
elif kind == "open":
    g = rng.randint(2, 40)
    print(g * rng.randint(1, 9), g * rng.randint(1, 9), rng.randint(g, 10**6))
elif kind == "big":
    print(rng.randint(5 * 10**5, 10**6), rng.randint(5 * 10**5, 10**6), rng.randint(1, 10**6))
elif kind == "rich":
    g = rng.choice([720720, 498960, 831600])
    print(g, g, rng.randint(g // 4, g - 1))
elif kind == "tiny":
    print(10**6, 10**6 - 1, 10**6)
else:
    print(10**6 - rng.randint(0, 3) * 2, 10**6 - 1, rng.randint(1, 3))
