import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind in ("small", "planted", "common", "still"):
        m, n = rng.randint(1, 14), rng.randint(1, 14)
        if kind == "common":
            g = rng.randint(2, 5)
            m, n = g * rng.randint(1, 5), g * rng.randint(1, 5)
        a, s, u = rng.randrange(m), rng.randrange(m), rng.randrange(m)
        b, t, v = rng.randrange(n), rng.randrange(n), rng.randrange(n)
        if kind == "still":
            a = 0
            u = s if rng.random() < 0.6 else u
        if kind in ("planted", "common") or (kind == "still" and rng.random() < 0.5):
            k = rng.randint(0, m * n)
            u, v = (s + a * k) % m, (t + b * k) % n
    else:
        m, n = 10**9 - rng.randint(0, 1000), 10**9 - rng.randint(0, 1000)
        a, s = rng.randrange(1, m), rng.randrange(m)
        b, t = rng.randrange(1, n), rng.randrange(n)
        if kind == "shared":
            g = rng.choice([2**10, 3**8, 5**6, 10**6])
            m = g * rng.randint(10**9 // g // 2, 10**9 // g)
            n = g * rng.randint(10**9 // g // 2, 10**9 // g)
            a, s = rng.randrange(1, m), rng.randrange(m)
            b, t = rng.randrange(1, n), rng.randrange(n)
        elif kind == "coarse":
            g, h = rng.choice([2, 6, 1000]), rng.choice([2, 15, 1000])
            m, n = g * (10**9 // g), h * (10**9 // h)
            a, s = g * rng.randrange(1, m // g), rng.randrange(m)
            b, t = h * rng.randrange(1, n // h), rng.randrange(n)
        k = rng.randrange(10**17, 10**18)
        u, v = (s + a * k) % m, (t + b * k) % n
        if kind == "late":
            m, n = 999999937, 999999929
            a, s, t, b = 1, 0, 0, 1
            u, v = m - 1 - rng.randint(0, 50), rng.randint(0, 50)
        if kind == "never":
            m = n = 10**9
            a, b, s, t = 1, 1, 0, 0
            u = rng.randrange(m)
            v = (u + rng.randint(1, 1000)) % n
    print(m, a, s, u, n, b, t, v)
