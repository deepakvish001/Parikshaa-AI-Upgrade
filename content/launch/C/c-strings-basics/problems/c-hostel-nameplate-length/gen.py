import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
signs = letters + "0123456789-.'"
print(t)
for i in range(t):
    if kind == "full":
        n, pool = 40, signs
    elif kind == "one":
        n, pool = 1, signs
    elif kind == "shrink":
        n, pool = max(1, 40 - i % 40), letters
    elif kind == "long_short":
        n, pool = 40 if i % 2 == 0 else rng.randint(1, 3), letters
    elif kind == "signs":
        n, pool = rng.randint(1, 8), "0123456789-.'ab"
    else:
        n, pool = rng.randint(1, 10), letters
    print("".join(rng.choice(pool) for _ in range(n)))
