import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
p = A[4]
print(n, m, p)
for i in range(n):
    if kind == "small":
        c, t = rng.randint(1, 5), rng.randint(1, 7)
    elif kind == "rate":
        c, t = rng.choice([(2, 2), (7, 9), (4, 5), (9, 14), (1, 1)])
    elif kind == "random":
        c, t = rng.randint(1, 1000), rng.randint(1, 10**6)
    elif kind == "slow":
        c, t = 1, 10**6
    elif kind == "slowish":
        c, t = rng.randint(1, 3), rng.randint(9 * 10**5, 10**6)
    elif kind == "fast":
        c, t = 1000, 1
    else:
        c, t = rng.randint(1, 1000), rng.randint(5 * 10**5, 10**6)
    print(c, t)
