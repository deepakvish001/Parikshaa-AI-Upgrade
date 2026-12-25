import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import isqrt
kind = A[1]
top = 10**12
if kind == "small":
    n = rng.randint(1, 60)
    pots = [rng.randint(1, 300) for _ in range(rng.randint(1, 8))]
elif kind == "prime_small":
    n = rng.choice([2, 3, 5, 7, 11, 13, 17, 19])
    pots = [rng.randint(1, 200) for _ in range(6)]
elif kind == "edge":
    n = rng.choice([1, 4, 8, 9, 12, 16, 30, 36, 60])
    g = [__import__("math").gcd(n, x) for x in range(1, 80)]
    pre = [sum(g[:i + 1]) for i in range(len(g))]
    pots = [max(1, rng.choice(pre) + rng.choice([-1, 0, 1])) for _ in range(8)]
elif kind == "rich":
    n = rng.choice([963761198400, 698377680000, 97772875200, 735134400000])
    pots = [rng.randint(10**14, 10**15) for _ in range(20)]
elif kind == "prime":
    n = rng.choice([999999999989, 999999999961])
    pots = [rng.randint(10**14, 10**15) for _ in range(20)]
elif kind == "semi":
    n = rng.choice([999983 * 999979, 999983**2, 2 * 499999999979])
    pots = [rng.randint(10**14, 10**15) for _ in range(20)]
else:
    n = rng.randint(10**11, top)
    pots = [rng.randint(1, 10**15) for _ in range(20)]
print(n, len(pots))
print(*pots)
