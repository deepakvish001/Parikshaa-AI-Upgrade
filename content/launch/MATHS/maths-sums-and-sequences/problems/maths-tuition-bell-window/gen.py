import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "small":
    s, k = rng.randint(0, 20), rng.randint(1, 8)
    top = 60
elif kind == "one":
    s, k = rng.randint(0, 10), 1
    top = 30
elif kind == "late":
    s, k = rng.randint(30, 60), rng.randint(1, 9)
    top = 70
elif kind == "wide":
    s, k = rng.randint(0, 10), rng.randint(40, 90)
    top = 80
elif kind == "big":
    s, k = rng.randint(0, 10**11), rng.randint(1, 10**6)
    top = 10**12
else:
    s, k = rng.randint(0, 3), 1
    top = 10**12
print(s, k, q)
for _ in range(q):
    if kind == "max":
        low, high = rng.randint(0, 10), top - rng.randint(0, 5)
    else:
        low, high = sorted((rng.randint(0, top), rng.randint(0, top)))
        if kind not in ("big",) and rng.random() < 0.4:
            low = s + k * rng.randint(0, 3)
            high = max(low, s + k * rng.randint(0, 5))
    print(low, high)
