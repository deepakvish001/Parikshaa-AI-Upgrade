import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, q, kind = A[1], A[2], A[3]
if kind == "small":
    n = rng.randint(1, size)
elif kind == "power":
    p = rng.choice([2, 3, 5])
    n = p
    while n * p <= size:
        n *= p
elif kind == "many":
    n = 1
    for p in [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]:
        if n * p <= size:
            n *= p
elif kind == "smooth":
    n = 1
    while n * 7 <= size:
        n *= rng.choice([2, 2, 3, 3, 5, 7])
elif kind == "prime":
    n = size
    while any(n % d == 0 for d in range(2, int(n**0.5) + 1)):
        n -= 1
elif kind == "square":
    r = int(size**0.5)
    while any(r % d == 0 for d in range(2, int(r**0.5) + 1)):
        r -= 1
    n = r * r
elif kind == "fixed":
    n = size
elif kind == "full":
    n = size
divs = [d for d in range(1, int(n**0.5) + 1) if n % d == 0]
divs += [n // d for d in divs]
top = 60 if size <= 40 else 10**18
print(n, q)
for _ in range(q):
    if kind == "full":
        print(rng.choice([0, 0, 1, n - 1]), 10**18 - rng.randint(0, 1))
        continue
    d = rng.choice(divs)
    x = rng.choice([0, d % n, d * rng.randint(1, max(1, n // d)) % n, rng.randrange(n)])
    if size <= 40:
        last = rng.randint(1, top)
    else:
        last = rng.choice([top, top - rng.randint(0, 10**6), rng.randint(1, top), n * rng.randint(1, max(1, top // n)) - 1])
        last = max(1, min(last, 10**18))
    print(x, last)
