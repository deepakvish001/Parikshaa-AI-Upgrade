import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
def one():
    if kind in ('small', 'odd', 'square'):
        if kind == 'odd':
            D = rng.choice([2, 5, 10, 13, 17, 26, 29, 37, 41, 50, 53, 58])
        elif kind == 'square':
            D = rng.choice([1, 4, 9, 16, 25, 36, 49, 3, 8, 15, 24, 35, 48])
        else:
            D = rng.randint(2, 60)
        return (D, rng.choice([1, -1]), rng.randint(1, 5))
    if kind == 'long':
        D = rng.randint(9 * 10**8, 10**9)
        return (D, 1, rng.randint(10**17, 10**18))
    if kind == 'oddbig':
        n = rng.randint(100, 31000)
        D = rng.choice([n * n + 1, n * n + 4 if n % 2 else n * n + 1])
        return (D, rng.choice([1, -1]), rng.randint(10**17, 10**18))
    if kind == 'primeone':
        while True:
            p = rng.randrange(10**8 + 1, 10**9, 4)
            q = 2
            while q * q <= p and p % q:
                q += 1
            if q * q > p:
                return (p, rng.choice([1, -1]), rng.randint(10**17, 10**18))
    if kind == 'top':
        return (rng.choice([10**9, 10**9 - 1, 999999937, 961000000, 999950885]), rng.choice([1, -1]), 10**18)
    return (rng.randint(1, 10**9), rng.choice([1, -1]), rng.randint(1, 10**18))
t = A[1]
print(t)
for _ in range(t):
    print(*one())
