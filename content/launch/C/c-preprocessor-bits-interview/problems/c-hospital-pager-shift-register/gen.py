import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    b = rng.choice([0, 1, 2, 3, 255, rng.randrange(256)])
    if kind == "short":
        k = rng.randint(1, 5)
    elif kind == "small":
        k = rng.randint(1, 30)
    elif kind == "one":
        k = 1
    elif kind == "huge":
        k = 10 ** 9 - rng.randint(0, 100)
        b = rng.choice([255, 2, rng.randrange(256)])
    else:
        k = rng.randint(1, 10 ** 9)
    print(b, k)
