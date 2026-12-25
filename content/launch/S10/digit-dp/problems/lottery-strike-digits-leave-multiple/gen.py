import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    n, k = rng.randint(1, 80), rng.randint(1, 16)
elif kind == "small":
    n, k = rng.randint(100, 3000), rng.randint(2, 16)
elif kind == "prime":
    n, k = rng.randint(500, 3000), rng.choice([7, 11, 13])
elif kind == "even":
    n, k = rng.randint(100, 3000), rng.choice([2, 4, 8, 10, 16])
elif kind == "zeros":
    n, k = rng.choice([10, 100, 101, 1000, 1001, 2000]), rng.randint(2, 16)
elif kind == "nine":
    n, k = rng.randint(100, 3000), rng.choice([3, 9, 12, 15])
else:
    n = rng.randint(10**17, 10**18)
    k = A[2]
    if kind == "top":
        n = 10**18
    elif kind == "nines":
        n = 10**18 - 1
print(n, k)
