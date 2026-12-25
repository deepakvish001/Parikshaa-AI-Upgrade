import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        days, rate = rng.randint(1, 6), rng.randint(1, 20)
        k = rng.randint(0, 5)
    elif kind == "repeat":
        days, rate = rng.randint(1, 8), rng.randint(1, 1000)
        k = rng.randint(10, 60)
    else:
        days, rate = rng.randint(50, 60), rng.randint(900, 1000)
        k = rng.randint(0, 60)
    slips = [rng.randint(1, days) for _ in range(k)]
    if kind == "ends" and k:
        slips[0] = days
    print(days, rate, k, *slips)
