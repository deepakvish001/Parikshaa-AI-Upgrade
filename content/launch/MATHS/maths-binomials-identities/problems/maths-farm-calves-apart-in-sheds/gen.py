import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, A[2])
    d = rng.randint(1, 4) if rng.random() < 0.85 else rng.randint(n, n + 4)
    k = rng.randint(1, n) if rng.random() < 0.85 else rng.randint(1, n + 2)
    print(n, k, d)
else:
    K = 200000
    if kind == "plain":
        print(10**9 - rng.randint(0, 1000), K - rng.randint(0, 100), 1)
    elif kind == "shift":
        d = rng.randint(2, 500)
        print(10**9 - rng.randint(0, 1000), K - rng.randint(0, 100), d)
    elif kind == "tight":
        n = K + rng.randint(0, 50)
        print(n, K, rng.randint(1, 100))
    elif kind == "far":
        k = rng.randint(150000, K)
        d = rng.randint(2, 50000)
        print(rng.randint(10**8, 10**9), k, d)
    else:
        print(10**9, K, 2)
