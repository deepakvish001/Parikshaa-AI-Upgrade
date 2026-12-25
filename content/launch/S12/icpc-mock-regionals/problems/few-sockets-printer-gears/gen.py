import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, kind = A[1], A[2], A[3], A[4]
print(n, k, m)
for i in range(n):
    if kind == "small":
        t, c, r = rng.randint(1, 5), rng.randint(1, 4), rng.randint(0, 9)
    elif kind == "same":
        t, c, r = 2, 3, 4
    elif kind == "traps":
        if i % 2 == 0:
            t, c, r = 1, 1, rng.randint(8, 20)
        else:
            t, c, r = rng.randint(2, 4), rng.randint(3, 9), 0
    elif kind == "slow":
        t, c, r = rng.randint(900000, 10**6), 1, 10**6
    elif kind == "huge":
        t, c, r = rng.randint(1, 10**6), rng.randint(1, 10**6), rng.randint(0, 10**6)
    else:
        t, c, r = rng.randint(1, 100), rng.randint(1, 100), rng.randint(0, 1000)
    print(t, c, r)
