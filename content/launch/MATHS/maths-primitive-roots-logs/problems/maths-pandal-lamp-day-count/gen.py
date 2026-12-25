import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
def one():
    if kind in ('small', 'shared', 'zero', 'head'):
        if kind == 'shared':
            m = rng.choice([8, 12, 16, 18, 24, 27, 36, 48, 72, 96, 108])
            a = rng.choice([x for x in (2, 3, 4, 6, 9, 10) if x < m])
        elif kind == 'head':
            m = rng.choice([32, 64, 81, 128, 243, 256])
            a = rng.choice([2, 3, 6])
        else:
            m = rng.randint(2, 40)
            a = rng.randint(0, m - 1)
        x = 1
        seen = []
        for _ in range(30):
            seen.append(x)
            x = x * a % m
        b = rng.choice(seen) if rng.random() < 0.75 else rng.randint(0, m - 1)
        if kind == 'zero':
            b = rng.choice([0, 1 % m])
        L = rng.randint(0, 12) if rng.random() < 0.7 else rng.randint(30, 80)
        return (a, b % m, m, L, L + rng.randint(0, 150))
    if kind == 'prime':
        m = 10**9 - rng.randint(0, 3000)
        while not is_prime(m):
            m -= 1
        a = rng.randint(2, m - 2)
        b = pow(a, rng.randint(0, 10**9), m)
        return (a, b, m, rng.randint(0, 5), 10**18 - rng.randint(0, 5))
    if kind == 'root':
        m = rng.choice([999999937, 754974721, 998244353])
        a = rng.choice([5, 3, 7, 11, 13])
        b = rng.choice([1, a, m - 1, pow(a, m - 2, m), rng.randint(1, m - 1)])
        return (a, b, m, 0, 10**18)
    if kind == 'bigshared':
        k = rng.randint(10, 20)
        odd = 10**9 >> k
        odd -= 1 - odd % 2
        m = (1 << k) * odd
        a = 2 * rng.randint(1, 1000)
        b = pow(a, rng.randint(1, 10**6), m)
        return (a, b, m, rng.randint(0, 40), rng.randint(10**17, 10**18))
    if kind == 'zerolamp':
        m = rng.choice([2**29, 3**18, 5**12, 6**11, 10**9])
        a = rng.choice([2, 3, 5, 6, 10])
        return (a, 0, m, rng.randint(0, 40), 10**18)
    m = rng.randint(10**8, 10**9)
    a = rng.randint(0, m - 1)
    b = pow(a, rng.randint(0, 10**6), m)
    return (a, b, m, rng.randint(0, 10**9), rng.randint(10**17, 10**18))
t = A[1]
print(t)
for _ in range(t):
    print(*one())
