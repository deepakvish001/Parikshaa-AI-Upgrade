import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abc"
lim = [rng.randint(0, 3) for _ in range(26)]
s = [rng.choice(letters) for _ in range(n)]
cost = [rng.randint(1, 20 if n < 100 else 10**6) for _ in range(n)]
if kind == "one":
    s = ["a"] * n
    lim[0] = rng.randint(1, 3)
elif kind == "bridge":
    s = ["a" if i % 3 != 2 else "b" for i in range(n)]
    lim[0] = rng.randint(1, 2)
    lim[1] = 0
elif kind == "allzero":
    lim = [0] * 26
    cost = [10**6 if n >= 100 else c for c in cost]
elif kind == "free":
    lim = [10**5] * 26
elif kind == "equal":
    cost = [7] * n
    lim = [1] * 26
elif kind == "rising":
    s = ["a"] * n
    cost = [10**6 - n + i for i in range(n)]
    lim[0] = 1
elif kind == "big":
    s = ["z"] * n
    cost = [10**6] * n
    lim[25] = 1
elif kind == "half":
    s = ["a"] * n
    lim[0] = n // 2
print("".join(s))
print(*lim)
print(*cost)
