import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
p = [rng.randint(1, 12) for _ in range(n)]
a = [rng.randint(0, 30) for _ in range(n)]
if kind == "one":
    p = [rng.randint(2, 9)] * n
elif kind == "coprime":
    p = [rng.choice([3, 4, 5, 7, 11]) for _ in range(n)]
elif kind == "even":
    p = [rng.choice([4, 6, 8, 10, 12]) for _ in range(n)]
elif kind == "same":
    p = [6] * n
    a = [rng.choice([1, 7, 13])] * n
elif kind == "far":
    a = [rng.randint(0, 10**6) for _ in range(n)]
    p = [rng.randint(1, 100) for _ in range(n)]
elif kind == "big":
    a = [rng.randint(0, 10**6) for _ in range(n)]
    p = [rng.randint(50, 100) for _ in range(n)]
elif kind == "all":
    p = [1] * n
    a = [rng.randint(0, 10**6) for _ in range(n)]
elif kind == "half":
    p = [2] * n
    a = [i % 2 for i in range(n)]
elif kind == "primes":
    p = [rng.choice([83, 89, 97]) for _ in range(n)]
    a = [rng.randint(0, 10**6) for _ in range(n)]
elif kind == "clash":
    p = [rng.choice([60, 72, 84, 90, 96, 100]) for _ in range(n)]
    a = [rng.randint(0, 10**6) for _ in range(n)]
print(n)
print(*p)
print(*a)
