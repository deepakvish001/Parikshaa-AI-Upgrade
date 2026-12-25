import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
def cost(a, b):
    total, d = 0, 1
    while 10 ** (d - 1) <= b:
        lo, hi = max(a, 10 ** (d - 1)), min(b, 10 ** d - 1)
        if lo <= hi:
            total += (hi - lo + 1) * d
        d += 1
    return total
if kind == 'random':
    print(rng.randint(1, 150), rng.randint(0, 700))
elif kind == 'tiny':
    first = rng.randint(1, 1200)
    print(first, rng.randint(0, 2 * len(str(first))))
elif kind == 'edge':
    k = rng.randint(1, 3)
    print(10 ** k - rng.randint(0, min(3, 10 ** k - 1)), rng.randint(0, 40))
elif kind in ('exact', 'short'):
    first = rng.randint(1, 150)
    last = first + rng.randint(0, 120)
    print(first, cost(first, last) - (1 if kind == 'short' else 0))
elif kind == 'long':
    print(rng.randint(1, 9), rng.randint(200, 4000))
elif kind == 'big':
    print(rng.randint(1, 10**12), rng.randint(10**13, 10**15))
elif kind == 'bigexact':
    first = rng.randint(1, 10**9)
    print(first, cost(first, rng.randint(10**10, 10**13)) - rng.randint(0, 1))
elif kind == 'max':
    print(1, 10**15 - (seed % 3))
elif kind == 'farmax':
    print(10**12 - (seed % 3), 10**15)
elif kind == 'border':
    k = rng.randint(9, 11)
    print(10 ** k - rng.randint(1, 5), 10**15 - rng.randint(0, 100))
