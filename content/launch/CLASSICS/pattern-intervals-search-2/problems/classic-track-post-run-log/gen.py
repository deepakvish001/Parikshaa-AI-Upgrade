import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
LO, HI = -2**31, 2**31 - 1
posts = []
if kind == "one":
    s = rng.randint(LO, HI - n)
    posts = list(range(s, s + n))
elif kind == "top":
    posts = list(range(HI - n + 1, HI + 1))
elif kind == "bottom":
    posts = list(range(LO, LO + n))
elif kind == "lone":
    step = (HI - LO) // max(n, 1)
    posts = [LO + i * step + rng.randint(0, step // 2) for i in range(n)]
elif kind == "ends":
    k = n // 2
    posts = list(range(LO, LO + k)) + list(range(HI - (n - k) + 1, HI + 1))
elif kind == "pairs":
    posts = [-n + 3 * (i // 2) + i % 2 for i in range(n)]
elif kind == "small":
    posts = sorted(rng.sample(range(-n, n + 1), n))
else:
    x = rng.randint(-10**9, 10**9)
    for i in range(n):
        x += 1 if rng.random() < 0.7 else rng.randint(2, 1000)
        posts.append(x)
print(n)
if n:
    print(*posts)
