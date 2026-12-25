import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
L = 10**18
for i in range(t):
    if kind == "small":
        n = rng.randint(1, 60)
        k = rng.randint(1, max(1, rng.choice([1, 2, 3, n // 2, n])))
    elif kind == "medium":
        n = rng.randint(100, 3000)
        k = rng.randint(1, rng.choice([1, 3, 20, n]))
    elif kind == "one":
        n = rng.randint(L // 2, L)
        k = 1
    elif kind == "huge":
        n = rng.randint(L // 2, L)
        k = rng.choice([rng.randint(1, 10), rng.randint(1, 10**6), rng.randint(1, n)])
    elif kind == "pow":
        x = rng.randint(1, 59)
        n = min(L, max(1, (1 << x) + rng.choice([-1, 0, 1, rng.randint(-3, 3)])))
        k = max(1, rng.choice([1, 2, 3, (1 << rng.randint(0, x)) + rng.choice([-1, 0, 1])]))
    elif kind == "edge":
        n = L - rng.randint(0, 100)
        d = rng.randint(1, 58)
        k = max(1, (n >> d) + rng.choice([-1, 0, 1]))
    else:
        n = rng.randint(1, L)
        k = max(1, n // rng.randint(1, 1000))
    k = min(k, n)
    where = A[3] if len(A) > 3 else "any"
    if where == "last":
        p = n
    elif where == "ends":
        p = rng.choice([1, n, n // 2 + 1, max(1, n // 2), (n + 1) // 2])
    elif where == "right":
        p = n - rng.randint(0, min(n - 1, 50))
    else:
        p = rng.randint(1, n)
    print(n, k, p)
