import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    k = rng.randint(1, 5)
    n = rng.randint(1, {1: 9, 2: 9, 3: 8, 4: 7, 5: 6}[k])
    p = rng.randint(0, k)
    q = rng.randint(0, k - p)
elif kind == "tight":
    k = rng.randint(2, 5)
    q = rng.randint(1, min(k, 4))
    p = k - q if int(A[2]) % 2 else rng.randint(0, k - q)
    n = q + 2 * rng.randint(0, 1)
elif kind == "zero":
    p = rng.randint(30000, 49999)
    q = rng.randint(1000, 29000)
    q += (p + q) % 2
    k = p + q
    n = (10**9 + 6) * rng.randint(1, 10**8)
elif kind == "big":
    p = rng.randint(30000, 70000)
    q = 100000 - p
    k = rng.randint(100000, 10**9)
    n = rng.randint(10**17, 10**18)
else:
    n, k, p, q = int(A[2]), int(A[3]), int(A[4]), int(A[5])
print(n, k, p, q)
