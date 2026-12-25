import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
print(q)
for c in range(q):
    if kind == "small":
        s, t = rng.randint(0, 20), rng.randint(0, 20)
        a, b = rng.randint(1, A[3]), rng.randint(1, A[3])
        d = rng.randint(0, A[4])
    elif kind == "shared":
        g = rng.randint(2, 6)
        s, t = rng.randint(0, 40), rng.randint(0, 40)
        a, b = g * rng.randint(1, 6), g * rng.randint(1, 6)
        d = rng.randint(0, 3)
    elif kind == "large":
        s, t = rng.randint(0, 10**9), rng.randint(0, 10**9)
        a, b = rng.randint(1, 10**9), rng.randint(1, 10**9)
        d = rng.randint(0, 200)
    elif kind == "gcd":
        g = rng.choice([1, 7, 100, 401, 1000, 99991])
        s, t = rng.randint(0, 10**9), rng.randint(0, 10**9)
        a, b = g * rng.randint(1, 10**9 // g), g * rng.randint(1, 10**9 // g)
        d = rng.choice([0, 1, 200])
    elif kind == "far":
        a = rng.randint(10**9 - 2000, 10**9)
        b = a - 1
        s, t = rng.randint(10**8, 9 * 10**8), 0
        d = rng.randint(0, 2)
        if c % 2:
            s, t, a, b = t, s, b, a
    else:
        a = rng.choice([1, 10**9, 10**9 - 1])
        b = rng.choice([10**9, 10**9 - 1, 999999937])
        s, t = rng.choice([0, 10**9]), rng.choice([0, 10**9])
        d = rng.choice([0, 200])
    print(s, a, t, b, d)
