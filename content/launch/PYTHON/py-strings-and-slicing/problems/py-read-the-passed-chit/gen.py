import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
inner = "abcdefghij0123456789*#="
if kind == "same":
    s = "a" * n
else:
    s = "".join(rng.choice(inner) for _ in range(n))
if kind == "big":
    k = rng.randint(n, 1000) if n < 1000 else 1000
elif kind == "one":
    k = 1
elif kind == "small":
    k = rng.randint(2, 3)
else:
    k = rng.randint(1, max(1, n))
print(s)
print(k)
