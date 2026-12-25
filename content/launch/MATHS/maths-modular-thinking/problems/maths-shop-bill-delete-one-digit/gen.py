import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("0123456789") for _ in range(n))
    k = rng.randint(1, 30)
elif kind == "two":
    s = "".join(rng.choice("12") for _ in range(n))
    k = rng.randint(2, 12)
elif kind == "same":
    s = rng.choice("123456789") * n
    k = rng.choice([7, 9, 11, 37, 101])
elif kind == "zeros":
    s = "".join(rng.choice("0000001") for _ in range(n))
    k = rng.choice([2, 5, 8, 10, 1000])
elif kind == "one":
    s = "".join(rng.choice("0123456789") for _ in range(n))
    k = 1
elif kind == "big":
    s = "".join(rng.choice("123456789") for _ in range(n))
    k = rng.randint(9000000, 10**7)
elif kind == "pow":
    s = "".join(rng.choice("0123456789") for _ in range(n))
    k = 10**7
else:
    s = "9" * n
    k = 9999991
print(s)
print(k)
