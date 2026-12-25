import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(3, 8)
    k = rng.randint(2, min(4, n))
elif kind == "few":
    n = rng.randint(6, 12)
    k = 2 + rng.randint(0, 1)
elif kind == "over":
    n = rng.randint(3, 6)
    k = rng.randint(n, n + 3)
elif kind == "full":
    n = rng.randint(3, 8)
    k = n
elif kind == "power":
    n = rng.choice([4, 8, 9, 6, 12])
    k = 2 if n > 9 else rng.randint(2, 3)
elif kind == "rich":
    n = rng.choice([735134400, 698377680, 551350800, 800000000])
    k = rng.randint(490, 500)
elif kind == "prime":
    n = rng.choice([999999937, 999999893, 999999929, 99999989])
    k = rng.randint(2, 500)
elif kind == "square":
    p = rng.choice([31607, 31601, 31583])
    n = p * p
    k = rng.randint(2, 500)
elif kind == "even":
    n = 2 * rng.randint(2, 500000000)
    k = rng.choice([2, 3, 500])
else:
    n = rng.randint(3, 10**9)
    k = rng.randint(2, 500)
print(n, k)
