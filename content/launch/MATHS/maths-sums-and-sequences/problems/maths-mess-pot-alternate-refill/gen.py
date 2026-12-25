import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    small = kind.startswith("s")
    v = rng.randint(1, 12) if small else rng.randint(1, 10**6)
    b = rng.randint(1, v)
    x0, c1, c2 = rng.randint(0, 100), rng.randint(0, 100), rng.randint(0, 100)
    n = rng.randint(0, 60) if small else rng.randint(0, 10**18)
    if kind == "sfull":
        b = v
    elif kind == "szero":
        n = rng.randint(0, 2)
    elif kind == "ssame":
        c2 = c1
    elif kind == "sfar":
        c1, c2 = rng.choice([(0, 100), (100, 0)])
        v = rng.randint(2, 40)
        b = 1
    elif kind == "full":
        b = v
    elif kind == "slow":
        v = 10**6
        b = rng.randint(1, 3)
        x0, c1, c2 = 100, 0, rng.randint(0, 30)
        n = rng.randint(10**6 + 2, 8 * 10**6)
    elif kind == "odd":
        v = rng.randint(2, 6)
        b = v - 1 if rng.randint(1, 2) == 1 else 1
        c1, c2 = 100, 0
        n = rng.randint(5 * 10**16, 10**17) * 10 + 1
    elif kind == "mid":
        v = rng.randint(10**5, 10**6)
        b = rng.randint(1, 20)
        n = rng.randint(10**3, 10**6)
    elif kind == "huge":
        n = 10**18 - rng.randint(0, 1)
        v = 10**6
        b = rng.choice([1, 2, 10**6])
    print(v, b, x0, c1, c2, n)
