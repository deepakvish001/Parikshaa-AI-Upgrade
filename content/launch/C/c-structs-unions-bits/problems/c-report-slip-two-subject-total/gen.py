import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    roll = rng.randint(1, 100000)
    hi = 500
    if kind == "small":
        roll, hi = rng.randint(1, 50), 5
    if kind == "same":
        m = s = 250
    elif kind == "big":
        roll, m, s = rng.randint(40000, 100000), rng.randint(300, 500), rng.randint(300, 500)
    elif kind == "zero":
        m = s = 0
    else:
        m, s = rng.randint(0, hi), rng.randint(0, hi)
    print(roll, m, s)
