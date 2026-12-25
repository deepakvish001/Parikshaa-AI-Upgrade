import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
large = kind.startswith("big")
if not large:
    n = rng.randrange(1, 15)
    m = rng.randrange(1, n + 1)
    top = rng.choice([2, 3, 100])
    if kind == "full":
        m = n
    if kind == "one":
        m = 1
    t = [rng.randrange(1, top + 1) for _ in range(m)]
    s = [rng.randrange(1, top + 1) for _ in range(n)]
    if kind == "same":
        s = [top] * n
        t = [rng.randrange(1, top + 1)] * m
    if kind in ("plant", "trap", "lead", "holes", "full"):
        base = rng.randrange(1, 5)
        t = [base + rng.randrange(4) for _ in range(m)]
        for _ in range(rng.randrange(1, 4)):
            d = rng.randrange(n - m + 1)
            c = rng.randrange(1 - base, 9)
            s[d:d + m] = [v + c for v in t]
            if kind == "trap" and m >= 2:
                i, j = rng.sample(range(m), 2)
                if s[d + i] < 100 and s[d + j] > 1:
                    s[d + i] += 1
                    s[d + j] -= 1
    if kind != "full" or rng.random() < 0.5:
        p = rng.choice([0.0, 0.2, 0.5])
        if kind == "holes":
            p = 0.7
        t = [0 if rng.random() < p else v for v in t]
    if kind == "lead":
        for i in range(rng.randrange(m)):
            t[i] = 0
    if not any(t):
        t[rng.randrange(m)] = rng.randrange(1, top + 1)
else:
    n = 100000
    m = 50000
    if kind == "biglast":
        s = [7] * n
        t = [3] * (m - 1) + [4]
    elif kind == "bigsame":
        s = [100] * n
        t = [1] * m
    elif kind == "bigsmall":
        m = rng.choice([1, 2, 5])
        s = [rng.randrange(1, 4) for _ in range(n)]
        t = [rng.randrange(1, 4) for _ in range(m)]
    else:
        m = rng.choice([1000, 30000, 50000, 99999])
        period = rng.choice([1, 7, 100, 997])
        unit = [rng.randrange(11, 61) for _ in range(period)]
        shift = rng.randrange(-10, 41)
        s = [unit[i % period] + shift for i in range(n)]
        t = [unit[i % period] for i in range(m)]
        lost = rng.choice([0.0, 0.3, 0.9])
        t = [0 if rng.random() < lost else v for v in t]
        if kind == "bigstep":
            cut = rng.randrange(n // 3, 2 * n // 3)
            s = s[:cut] + [v + 3 for v in s[cut:]]
        if kind == "bigtrap":
            for a in range(rng.randrange(m), n - 1, 20000):
                s[a] += 1
                s[a + 1] -= 1
        if kind == "biglead":
            for i in range(m // 2):
                t[i] = 0
        if not any(t):
            t[-1] = unit[0]
print(n, len(t))
print(*s)
print(*t)
