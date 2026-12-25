import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 6)
    d = rng.randint(1, 4)
    h = rng.randint(0, n)
    r = rng.randint(0, d * (n - h) + 1) if h else 0
elif kind == "fresh":
    n = rng.randint(2, 7)
    d = rng.randint(1, 5)
    h, r = 0, 0
elif kind == "held":
    n = rng.randint(3, 6)
    d = rng.randint(2, 5)
    h = rng.randint(1, n - 2)
    r = rng.randint(1, d * (n - h) - 1)
elif kind == "large":
    n = rng.randint(600, 1000)
    d = rng.randint(2, 5)
    h = rng.randint(0, n // 4)
    r = rng.randint(0, d * 50) if h else 0
elif kind == "max":
    n, d = 1000, 5
    h = int(A[2])
    r = int(A[3])
else:
    n = rng.randint(900, 1000)
    d = int(A[2])
    h, r = 0, 0
print(n, d, h, r)
