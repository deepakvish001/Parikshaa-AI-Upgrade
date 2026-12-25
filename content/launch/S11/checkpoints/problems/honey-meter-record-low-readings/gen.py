import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, T = A[1], A[2]
print(T)
top = 10**9
fib = [1, 2]
while fib[-1] + fib[-2] <= top:
    fib.append(fib[-1] + fib[-2])
for i in range(T):
    if kind == "tiny":
        m = rng.randint(1, 12)
        N, a, b = rng.randint(1, 30), rng.randrange(m), rng.randrange(m)
    elif kind == "small":
        m = rng.randint(2, 300)
        N, a, b = rng.randint(1, 700), rng.randrange(m), rng.randrange(m)
    elif kind == "down":
        m = rng.randint(2, 2000)
        a = max(0, m - rng.randint(1, 6))
        N, b = rng.randint(1, 1500), m - 1 - rng.randint(0, min(m - 1, 4))
    elif kind == "common":
        g = rng.randint(2, 30)
        k = rng.randint(2, 40)
        m = g * k
        N, a, b = rng.randint(1, 500), g * rng.randrange(k), rng.randrange(m)
    elif kind == "short":
        m = rng.randint(100, top)
        N, a, b = rng.randint(1, 60), rng.randrange(m), rng.randrange(m)
    elif kind == "random":
        m = rng.randint(top // 2, top)
        N, a, b = rng.randint(1, top), rng.randrange(m), rng.randrange(m)
    elif kind == "slow":
        m = top - rng.randint(0, 3)
        N, a, b = top - rng.randint(0, 3), m - rng.randint(1, 3), m - 1 - rng.randint(0, 3)
    elif kind == "one":
        m = top - rng.randint(0, 1000)
        N, a, b = top, rng.choice([1, 0, m - 1]), rng.randrange(m)
    elif kind == "fib":
        j = rng.randint(len(fib) - 8, len(fib) - 1)
        m = fib[j]
        N, a, b = rng.choice([top, m, m // 2]), rng.choice([fib[j - 1], fib[j - 2]]), m - 1 - rng.randint(0, 5)
    elif kind == "near":
        d = rng.randint(2, 100)
        m = top - rng.randint(0, 100)
        a = m // d + rng.randint(-2, 2)
        N, b = rng.randint(top // 2, top), m - 1 - rng.randint(0, 100)
    else:
        m = 2**29
        N, a, b = rng.randint(1, top), 2 ** rng.randint(1, 28) * rng.choice([1, 3, 5]) % m, rng.randrange(m)
    print(N, m, a, b)
