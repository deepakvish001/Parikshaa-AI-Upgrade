import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "random":
    k = rng.randint(1, n)
    s = [rng.randint(0, 1) for _ in range(n)]
else:
    if mode == "shared":
        g = rng.choice([2, 3, 4]) if n >= 8 else 2
        n = max(g, n - n % g)
        k = g * rng.randint(1, max(1, min(n // g, 6 if n > 20 else n // g)))
    elif mode == "evenper":
        g = rng.choice([1, 2])
        n = max(2 * g, n - n % g)
        k = 2 * g
    elif mode == "full":
        k = n
    elif mode == "one":
        k = 1
    elif mode == "half":
        n = n - n % 2
        k = n // 2
    elif mode == "half1":
        k = n // 2 + 1
    else:
        k = rng.randint(1, n)
    if mode == "full":
        s = [rng.randint(0, 1)] * n
    else:
        p = rng.choice([0.1, 0.5, 0.9])
        press = [1 if rng.random() < p else 0 for _ in range(n)]
        d = [0] * (n + 1)
        for i in range(n):
            if press[i]:
                d[i] ^= 1
                if i + k <= n:
                    d[i + k] ^= 1
                else:
                    d[0] ^= 1
                    d[i + k - n] ^= 1
        s, c = [], 0
        for i in range(n):
            c ^= d[i]
            s.append(c)
        if mode == "broken":
            s[rng.randrange(n)] ^= 1
print(n, k)
print("".join(map(str, s)))
