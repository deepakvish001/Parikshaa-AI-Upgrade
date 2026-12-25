import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        n = rng.randint(2, 20)
        a, b = rng.sample(range(1, n + 1), 2)
    elif kind == "last":
        n = rng.randint(2, 60)
        a, b = n, rng.randint(1, n - 1)
        if rng.random() < 0.5:
            a, b = b, a
    elif kind == "odd":
        n = rng.choice([3, 5, 9, 17, 33, 11, 13, 19])
        a, b = rng.sample(range(1, n + 1), 2)
    elif kind == "near":
        n = rng.randint(3, 60)
        a = rng.randint(1, n - 1)
        a, b = rng.choice([(a, a + 1), (a + 1, a)])
    elif kind == "power":
        n = rng.choice([2, 4, 8, 16, 32]) + rng.randint(0, 1)
        a, b = rng.sample(range(1, n + 1), 2)
    elif kind == "lastbig":
        n = rng.choice([2**29 + 1, 2**28 + 3, 999999999, 10**9, 2**20 + 1, rng.randint(10**8, 10**9)])
        a, b = n, rng.choice([1, 2, n - 1, rng.randint(1, n - 1)])
    elif kind == "nearbig":
        n = rng.randint(10**8, 10**9)
        a = rng.randint(1, n - 1)
        b = a + 1
    else:
        n = rng.randint(2, 10**9)
        a, b = rng.sample(range(1, n + 1), 2)
    print(n, a, b)
