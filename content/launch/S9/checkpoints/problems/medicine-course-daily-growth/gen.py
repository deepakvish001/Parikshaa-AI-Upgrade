import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
many = [963761198400, 735134400, 549755813888, 321253732800, 698377680000, 867962062500]
big = [999999999989, 999966000289, 999999999958, 999983 * 999979, 2 * 499999999979, 997 * 997 * 997 * 991]
print(q)
for i in range(q):
    if kind == "small":
        N, k = rng.randint(2, 200), rng.randint(1, 5)
    elif kind == "smooth":
        N, k = rng.choice([8, 16, 24, 36, 48, 60, 64, 72, 96, 120, 128, 144, 180, 210]), rng.randint(1, 6)
    elif kind == "many":
        N, k = rng.choice(many), rng.randint(3, 20)
    elif kind == "big":
        N, k = rng.choice(big), rng.randint(1, 5)
    elif kind == "deep":
        e = rng.randint(30, 39)
        N, k = 2**e, rng.randint(10, e + 1)
    elif kind == "heavy":
        N, k = 963761198400, 6 + i
    else:
        N, k = rng.randint(2, 10**12), rng.randint(1, 8)
    print(N, min(k, 40))
