import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    n = rng.randint(1, 99)
    k = rng.randint(1, 9)
    s = rng.randint(1, 12)
elif kind == "small":
    n = rng.randint(100, 5000)
    k = rng.choice([1, 2, 3, 7, 9, 11, 13, 37, 101])
    s = rng.randint(3, 22)
elif kind == "hit":
    n = rng.randint(100, 9999)
    x = rng.randint(n // 2, n)
    k = rng.choice([x, max(1, x // 2 if x % 2 == 0 else x)])
    s = sum(map(int, str(x)))
elif kind == "edge":
    n = rng.randint(10, 9999)
    k = 1
    s = sum(map(int, str(n)))
elif kind == "none":
    n = rng.randint(10, 999)
    k = rng.choice([9, 3])
    s = rng.choice([1, 2, 4, 5, 40])
else:
    top = 10**12
    n = rng.randint(top // 2, top)
    k = rng.randint(1, 10**9)
    s = rng.randint(30, 70)
    if kind == "one":
        n, k, s = top, 1, A[2]
    elif kind == "small-k":
        n, k, s = top - A[0], A[2], 54
    elif kind == "nine":
        n, k, s = 999999999999, A[2], A[3]
    elif kind == "mid":
        k = rng.randint(100000, 3000000)
print(n, k, s)
