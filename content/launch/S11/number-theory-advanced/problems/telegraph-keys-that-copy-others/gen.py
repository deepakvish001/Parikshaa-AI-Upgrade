import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
small = [2, 3, 5, 7, 11, 13, 17, 19, 31, 37, 41, 61, 73, 97, 101, 181, 193, 211]
big = [1000000007, 998244353, 999999937, 1000000007, 469762049]
if kind in ("small", "same", "ends", "chain"):
    p = rng.choice(small)
else:
    p = rng.choice(big) if kind != "rich" else 998244353
n = A[1]
divs = []
if kind in ("orders", "rich", "chain"):
    d = 1
    while d * d <= p - 1:
        if (p - 1) % d == 0:
            divs += [d, (p - 1) // d]
        d += 1
if kind == "same":
    k = rng.randint(1, p - 1)
    keys = [rng.choice([k, 1]) for _ in range(n)]
elif kind == "ends":
    keys = [rng.choice([1, p - 1, rng.randint(1, p - 1)]) for _ in range(n)]
elif kind in ("orders", "rich", "chain"):
    keys = [pow(rng.randint(1, p - 1), rng.choice(divs), p) for _ in range(n)]
elif kind == "distinct":
    keys = rng.sample(range(1, p), n)
else:
    keys = [rng.randint(1, p - 1) for _ in range(n)]
print(p, n)
print(*keys)
