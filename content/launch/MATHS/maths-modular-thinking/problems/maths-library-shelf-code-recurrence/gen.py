import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
if kind == "small":
    m = rng.randint(1, 8)
    p, q = rng.randrange(m), rng.randrange(m)
    top = 200
elif kind == "tail":
    m = rng.choice([8, 16, 27, 12, 18])
    base = 2 if m % 2 == 0 else 3
    p, q = base * rng.randrange(1, 4) % m, base * rng.randrange(1, 4) % m
    top = 40
elif kind == "zeroq":
    m = rng.randint(2, 30)
    p, q = rng.randrange(m), 0
    top = 100
elif kind == "long":
    m = rng.choice([997, 991, 983])
    p, q = 1, rng.choice([1, 2, 3, 5, 7, 11])
    top = 10**15
elif kind == "tailbig":
    m = 512 if t % 2 else 729
    base = 2 if m == 512 else 3
    p, q = base, base
    top = 10**15
else:
    m = 1000
    p, q = rng.randrange(m), rng.randrange(m)
    top = 10**15
a, b = rng.randrange(m), rng.randrange(m)
if kind in ("tail", "tailbig") and a == 0:
    a = 1 % m
print(m, p, q, a, b)
print(t)
low = top // 2 if top > 10**9 else 1
print(*[rng.randint(low, top) for _ in range(t)])
