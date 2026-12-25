import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        n, k = rng.randint(0, 8), rng.randint(1, 5)
        m = rng.randint(0, k)
    elif kind == "none":
        n, k, m = rng.randint(0, 8), rng.randint(1, 5), 0
    elif kind == "all":
        n, k = rng.randint(0, 9), rng.randint(1, 4)
        m = k
    elif kind == "tight":
        k = rng.randint(1, 5)
        m = rng.randint(0, k)
        n = max(0, m + rng.randint(-1, 1))
    elif kind == "max":
        n, k = rng.randint(9 * 10**5, 10**6), rng.randint(4 * 10**5, 6 * 10**5)
        m = rng.randint(1, min(k, n // 3))
    elif kind == "full":
        n, k = 10**6, 10**6
        m = rng.randint(0, 10**6)
    else:
        n, k = rng.randint(0, 10**6), rng.randint(1, 10**6)
        m = rng.randint(0, min(k, n + 1))
    print(n, k, m)
