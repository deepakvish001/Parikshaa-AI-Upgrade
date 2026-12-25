import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "fix":
    print(*A[2:])
elif kind == "small":
    print(rng.randint(1, 60), rng.randint(1, 60))
elif kind == "multiple":
    b = rng.randint(1, 25)
    print(b * rng.randint(1, 20), b)
elif kind == "one":
    a, b = rng.randint(2, 500), 1
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
elif kind == "coprime":
    a = rng.randint(2, 200)
    print(a, a + 1)
elif kind == "big":
    print(rng.randint(10**11, 10**12), rng.randint(10**11, 10**12))
elif kind == "thin":
    print(10**12 - rng.randint(0, 9), rng.randint(1, 3))
else:
    x, y = 1, 1
    while x + y <= 10**12:
        x, y = y, x + y
    print(y, x)
