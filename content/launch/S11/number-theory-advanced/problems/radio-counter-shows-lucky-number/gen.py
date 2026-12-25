import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
def prime(x):
    while x < 2 or any(x % q == 0 for q in range(2, int(x**0.5) + 1)):
        x += 1
    return x
top = hi
m = rng.randint(1, top)
a = rng.randrange(m)
e = rng.randint(1, 60)
b = pow(a, e, m)
N = rng.randint(1, 10**18 if rng.random() < 0.7 else 200)
if kind == "rand":
    if rng.random() < 0.3:
        b = rng.randrange(m)
elif kind == "tail":
    q = rng.choice([2, 3, 5, 6])
    t = 1
    while t * q * 7 <= top and rng.random() < 0.85:
        t *= q
    m = t * rng.choice([1, 3, 5, 7])
    a = (q * rng.randint(1, max(1, (m - 1) // q))) % m
    b = pow(a, rng.randint(1, 8), m) if rng.random() < 0.8 else rng.randrange(m)
elif kind == "zero":
    m = 2 ** rng.randint(0, len(bin(top)) - 3)
    a = rng.choice([0, 2 % m, (2 * rng.randrange(m)) % m])
    b = rng.choice([0, 0, a])
elif kind == "outside":
    g = rng.choice([2, 3, 5])
    m = g * rng.randint(2, max(2, top // g))
    a = (g * rng.randrange(1, m // g)) % m
    b = rng.choice([1 % m, rng.randrange(m)])
    N = rng.randint(10**17, 10**18)
elif kind == "small_order":
    m = rng.randint(2, top)
    a = rng.choice([1 % m, m - 1, 0])
    b = rng.choice([1 % m, m - 1, 0, a])
elif kind in ("long", "never"):
    m = prime(rng.randint(9 * 10**8, 99 * 10**7))
    a = rng.randint(2, m - 2)
    N = 10**18 - rng.randint(0, 1000)
    b = pow(a, rng.randint(10**8, 9 * 10**8), m)
    if kind == "never":
        a = pow(a, 2, m)
        b = rng.randrange(1, m)
        while pow(b, (m - 1) // 2, m) == 1:
            b = rng.randrange(1, m)
elif kind == "shortrange":
    m = prime(rng.randint(9 * 10**8, 99 * 10**7))
    a = rng.randint(2, m - 2)
    N = rng.randint(31, 10**6)
    b = pow(a, rng.randint(N - 5, N + 5), m)
elif kind == "composite":
    m = rng.choice([2**29, 3**18, 10**9, 223092870 * 4, 31607 * 31607, 2**10 * 3**12])
    a = rng.randrange(m)
    b = pow(a, rng.randint(1, 10**6), m)
    N = 10**18
print(m, a, b % m, N)
