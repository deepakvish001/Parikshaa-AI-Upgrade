import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd

T, kind = A[1], A[2]
TOP = 10**18
print(T)
fib = [1, 2]
while fib[-1] + fib[-2] <= TOP:
    fib.append(fib[-1] + fib[-2])
for _ in range(T):
    if kind == "small":
        m = rng.choice([rng.randint(1, 12), rng.randint(2, 100), rng.randint(100, 3000)])
        v = rng.choice([rng.randrange(m), rng.randrange(m), m - 1 if m > 1 else 0, m // 2, 0])
        w = rng.choice([0, rng.randrange(m), rng.randrange(m // 10 + 1), rng.randrange(m // 3 + 1)])
    elif kind == "random":
        m = rng.randint(TOP // 2, TOP)
        v = rng.randrange(m)
        w = rng.randrange(10 ** rng.randint(0, 17))
    elif kind == "fib":
        i = rng.randint(len(fib) - 6, len(fib) - 1)
        m, v = fib[i], fib[i - 1]
        w = rng.choice([0, 1, 2, 3, rng.randrange(1000), rng.choice(fib[:40])])
    elif kind == "one":
        m = rng.randint(TOP // 2, TOP)
        v = rng.choice([1, m - 1])
        w = rng.randrange(10 ** rng.randint(0, 9))
    elif kind == "common":
        g = rng.randint(10**6, 10**9)
        m = g * rng.randint(10**8, TOP // g)
        v = g * rng.randrange(m // g)
        w = rng.choice([0, g - 1, g, 2 * g + 1])
    elif kind == "near_half":
        m = rng.randint(TOP // 2, TOP)
        v = m // 2 + rng.randint(-2, 2)
        w = rng.randrange(10 ** rng.randint(0, 17))
    elif kind == "exact":
        m = rng.randint(TOP // 2, TOP)
        v = rng.randrange(1, m)
        far, near = m, v
        for _ in range(rng.randint(1, 20)):
            if near == 0:
                break
            far, near = near, far % near
        w = near
    print(m, v, w)
