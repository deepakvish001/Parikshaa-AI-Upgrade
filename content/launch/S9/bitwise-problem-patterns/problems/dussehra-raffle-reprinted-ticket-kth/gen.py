import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
q, kind = A[1], A[2]
top = 10**18
print(q)
for i in range(q):
    if kind == "small":
        low = rng.randint(0, 20)
        high = low + rng.randint(0, 30)
        c = rng.randint(0, 63)
    elif kind == "zero":
        low = 0
        high = rng.randint(0, 40)
        c = rng.randint(0, 40)
    elif kind == "one":
        low = high = rng.randint(0, 100)
        c = rng.randint(0, 100)
    elif kind == "block":
        j = rng.randint(1, 5)
        low = rng.randint(0, 4) << j
        high = low + (1 << j) - 1
        c = rng.randint(0, 255)
    elif kind == "high":
        low = top - rng.randint(20, 40)
        high = top - rng.randint(0, 19)
        c = rng.randint(0, top)
    elif kind == "wide":
        low = rng.randint(0, 1000)
        high = top - rng.randint(0, 1000)
        c = rng.randint(0, top)
    elif kind == "jagged":
        low = 1
        high = (1 << 59) - 2
        c = rng.randint(0, top)
    elif kind == "full":
        low = 0
        high = top
        c = rng.choice([top, (1 << 59) - 1, 1 << 59, 0])
    elif kind == "any":
        low, high = sorted([rng.randint(0, top), rng.randint(0, top)])
        c = rng.randint(0, top)
    elif kind == "near":
        low = (1 << 53) - rng.randint(1, 50)
        high = (1 << 53) + rng.randint(1, 50)
        c = rng.randint(0, 7) + (1 << 59)
    n = high - low + 1
    pick = rng.randrange(4)
    k = 1 if pick == 0 else n if pick == 1 else rng.randint(1, n) if pick == 2 else (n + 1) // 2
    print(low, high, c, k)
