import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
big = 10**9
for i in range(n):
    h = rng.randint(0, big)
    if kind == "small":
        t, h = rng.randint(1, 12), rng.randint(0, 20)
    elif kind == "primes":
        t, h = rng.choice([2, 3, 5, 6, 10, 15, 30]), rng.randint(0, 50)
    elif kind == "even":
        t, h = 2 * rng.randint(1, 6), rng.randint(0, 30)
    elif kind == "one":
        t = 1
    elif kind == "sorted":
        t, h = rng.randint(1, 30), big - n + i
    elif kind == "falling":
        t, h = rng.randint(1, 30), big - i
    elif kind == "flat":
        t, h = rng.randint(1, 30), big
    elif kind == "rich":
        t = rng.choice([83160, 98280, 90090, 30030, 60060])
    elif kind == "high":
        t = rng.randint(50000, 100000)
    else:
        t = rng.randint(1, 100000)
    print(t, h)
