import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
L = 10**18
print(t)
for i in range(t):
    if kind == "small":
        n = rng.randint(1, 40)
        p = rng.choice([n, rng.randint(1, n), rng.randint(1, n), 1])
    elif kind == "last":
        n = rng.randint(1, 200 if t < 100 else L)
        p = n
    elif kind == "near":
        n = rng.randint(2, 200 if t < 100 else L)
        p = n - rng.randint(0, min(3, n - 1))
    elif kind == "pow":
        x = rng.randint(1, 8 if t < 100 else 59)
        n = min(L, max(1, (1 << x) + rng.choice([-1, 0, 1, 2])))
        p = rng.choice([n, max(1, n - 1), 1 << (x - 1), (1 << (x - 1)) + 1, rng.randint(1, n)])
        p = min(p, n)
    elif kind == "ones":
        x = rng.randint(1, 59)
        n = (1 << x) + 1
        p = n - rng.choice([0, 0, 1])
    elif kind == "big":
        n = L - rng.randint(0, 1000)
        p = n - rng.choice([0, rng.randint(0, 100), rng.randint(0, n - 1)])
    else:
        n = rng.randint(1, L)
        p = rng.randint(1, n)
    print(n, p)
