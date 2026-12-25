import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n = A[1]
m = A[2]
low = "abcdefghijklmnopqrstuvwxyz"
print(n)
for _ in range(n):
    k = rng.randint(1, m)
    if kind == "mix":
        s = "".join(rng.choice(low + low.upper()) for _ in range(k))
    elif kind == "caps":
        s = "".join(rng.choice(low.upper()) for _ in range(k))
    elif kind == "one":
        s = rng.choice("aAzZ")
    elif kind == "full":
        s = "".join(rng.choice(low + low.upper()) for _ in range(m))
    else:
        s = rng.choice(low) + "".join(rng.choice(low) for _ in range(k - 1))
    print(s)
