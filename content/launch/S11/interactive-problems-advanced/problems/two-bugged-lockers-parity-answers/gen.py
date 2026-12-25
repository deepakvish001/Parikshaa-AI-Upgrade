import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n_max, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = n_max if kind != "mixed" else rng.randint(2, n_max)
    n = max(n, 2)
    B = n.bit_length()
    if kind == "adjacent":
        p = rng.randint(1, n - 1)
        q = p + 1
    elif kind == "ends":
        p, q = 1, n
    elif kind == "top":
        high = 1 << (B - 1)
        q = rng.randint(high, n)
        p = q - high if q > high else rng.randint(1, high - 1) if high > 1 else 1
    elif kind == "lowbitlarge":
        b = rng.randrange(B)
        pairs = []
        while not pairs:
            x, y = sorted(rng.sample(range(1, n + 1), 2)) if n < 10**6 else (rng.randint(1, n // 2), rng.randint(n // 2 + 1, n))
            low = (x ^ y) & -(x ^ y)
            if y & low:
                pairs = [(x, y)]
        p, q = pairs[0]
    else:
        p, q = rng.randint(1, n), rng.randint(1, n)
        while p == q:
            q = rng.randint(1, n)
    p, q = min(p, q), max(p, q)
    print(n, p, q)
