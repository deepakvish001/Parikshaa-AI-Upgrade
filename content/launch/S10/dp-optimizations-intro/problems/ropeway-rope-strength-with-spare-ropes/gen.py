import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 40)
    k = rng.randint(2, 5)
    a = rng.randint(1, 9)
    b = rng.randint(1, 9)
elif kind == "medium":
    n = rng.randint(50, 120)
    k = rng.randint(2, 8)
    a = rng.randint(1, 100)
    b = rng.randint(1, 100)
elif kind == "slowsnap":
    n = rng.randint(5, 60)
    k = rng.randint(2, 6)
    a = rng.randint(1, 3)
    b = rng.randint(20, 100)
elif kind == "slowhold":
    n = rng.randint(5, 60)
    k = rng.randint(2, 6)
    a = rng.randint(20, 100)
    b = rng.randint(1, 3)
elif kind == "equal":
    n = rng.randint(1, 60)
    k = rng.randint(2, 30)
    a = b = rng.randint(1, 100)
elif kind == "large":
    n = rng.randint(10**7, 10**8)
    k = rng.randint(2, 4)
    a = rng.randint(50, 100)
    b = rng.randint(50, 100)
elif kind == "many":
    n = rng.randint(10**7, 10**8)
    k = rng.randint(20, 30)
    a = rng.randint(1, 100)
    b = rng.randint(1, 100)
else:
    n = 10**8 - rng.randint(0, 5)
    k = 2
    a = rng.choice([1, 99, 100])
    b = rng.choice([1, 99, 100])
print(n, k, a, b)
