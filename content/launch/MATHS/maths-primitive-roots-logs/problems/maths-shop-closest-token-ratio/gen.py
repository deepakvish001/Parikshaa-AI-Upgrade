import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
cases = []
def one():
    if kind == 'small':
        return (rng.randint(1, 30), rng.randint(1, 30), rng.randint(1, 12), rng.randint(1, 12))
    if kind == 'topcut':
        q = rng.randint(1, 8)
        return (rng.randint(5 * q, 40 * q), q, rng.randint(1, 15), rng.randint(1, 20))
    if kind == 'tie':
        k = rng.randint(1, 6)
        return (2 * rng.randint(1, 10) + 1, 2 * k, 30, k)
    if kind == 'tiny':
        return (rng.randint(1, 3), rng.randint(50, 200), rng.randint(1, 10), rng.randint(1, 15))
    if kind == 'huge':
        return (rng.randint(1, 10**18), rng.randint(1, 10**18), rng.randint(10**8, 10**9), rng.randint(10**8, 10**9))
    if kind == 'fib':
        x, y = 1, 1
        while x + y <= 10**18:
            x, y = y, x + y
        return (y - rng.randint(0, 3), x, rng.randint(10**8, 10**9), 10**9)
    if kind == 'near':
        b = rng.randint(10**8, 10**9)
        a = rng.randint(1, b)
        m = rng.randint(10**8, 10**9 - 1)
        return (a * m + rng.randint(-1, 1), b * m, 10**9, 10**9)
    if kind == 'half':
        n = rng.randint(10**8, 10**9)
        return (1, 2 * n, 10**9, n)
    return (10**18 - rng.randint(0, 9), rng.randint(10**9, 10**12), 10**9, 10**9)
t = A[1]
print(t)
for _ in range(t):
    print(*one())
