import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    if kind == "small":
        r = rng.randint(1, 60)
        l = rng.randint(1, r)
    elif kind == "single":
        r = l = rng.randint(1, 300)
    elif kind == "edges":
        k = rng.randint(1, 11)
        l = max(1, 2**k + rng.randint(-1, 1))
        r = l + rng.randint(0, 2 ** rng.randint(0, 4))
    elif kind == "from1":
        l = 1
        r = rng.randint(1, 3000)
    elif kind == "wide":
        r = rng.randint(1000, 3000)
        l = rng.randint(1, 100)
    elif kind == "random":
        r = rng.randint(1, 10**15)
        l = rng.randint(1, r)
    elif kind == "power":
        k = rng.randint(20, 49)
        l = 2**k + rng.randint(-2, 2)
        r = min(10**15, l + rng.randint(0, 5))
    elif kind == "narrow":
        r = 10**15 - rng.randint(0, 10**6)
        l = r - rng.randint(0, 3)
    elif kind == "all":
        l = rng.randint(1, 3)
        r = 10**15 - rng.randint(0, 1000)
    else:
        l = rng.randint(1, 10**9)
        r = rng.randint(10**14, 10**15)
    print(l, r)
