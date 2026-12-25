import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind == "small":
        a, b = rng.randint(1, 12), rng.randint(1, 12)
        d = rng.randint(1, 80)
    elif kind == "common":
        g = rng.randint(2, 6)
        a, b = g * rng.randint(1, 6), g * rng.randint(1, 6)
        d = g * rng.randint(1, 30) if rng.random() < 0.8 else rng.randint(1, 90)
    elif kind == "equal":
        a = b = rng.randint(1, 9)
        d = a * rng.randint(1, 20) if rng.random() < 0.7 else rng.randint(1, 90)
    elif kind == "big":
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        d = rng.randint(1, 10**12)
        g = __import__("math").gcd(a, b)
        d = max(g, d // g * g)
    elif kind == "tiny":
        a = rng.randint(1, 4)
        b = a + rng.choice([1, 0, 2])
        d = 10**12 - rng.randint(0, 1000)
    elif kind == "near":
        a = 10**9 - rng.randint(0, 5)
        b = 10**9 - rng.randint(0, 5)
        d = 10**12 - rng.randint(0, 10**6)
        g = __import__("math").gcd(a, b)
        d = d // g * g
    else:
        a, b = rng.randint(1, 30), rng.randint(10**8, 10**9)
        if rng.random() < 0.5:
            a, b = b, a
        d = rng.randint(10**11, 10**12)
    print(a, b, d)
