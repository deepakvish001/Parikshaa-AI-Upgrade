import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 2 * 10**5
cases = []
for i in range(q):
    if kind == "small":
        n = rng.randint(1, 8)
        g = rng.randint(0, n)
        k = rng.randint(1, n)
        j = rng.randint(0, k)
    elif kind == "more":
        n = rng.randint(3, 9)
        g = rng.randint(1, 2)
        k = rng.randint(3, n)
        j = rng.randint(min(g + 1, k), k)
    elif kind == "short":
        n = rng.randint(3, 9)
        g = rng.randint(n - 2, n)
        k = rng.randint(2, n)
        j = rng.randint(0, max(0, k - (n - g) - 1))
    elif kind == "extreme":
        n = rng.randint(1, 8)
        g = rng.choice([0, n])
        k = rng.choice([1, n])
        j = rng.choice([0, k])
    elif kind == "large":
        n = rng.randint(big // 2, big)
        g = rng.randint(0, n)
        k = rng.randint(1, n)
        j = rng.randint(0, k)
    else:
        n = big - rng.randint(0, 3)
        g = n // 2
        k = n - rng.randint(0, 3)
        j = k // 2
    cases.append((n, g, k, j))
print(q)
for c in cases:
    print(*c)
