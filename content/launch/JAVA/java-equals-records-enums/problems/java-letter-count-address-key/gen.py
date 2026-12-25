import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 10 ** 9
print(q)
for i in range(q):
    t = rng.choice([1, 1, 2, 3])
    if kind == "swap":
        a, h = rng.choice([(5, 9), (9, 5), (7, 7)])
    elif kind == "collide":
        a, h = rng.choice([(1, 62), (2, 31), (3, 0 + 1), (1, 32), (2, 1)])
    elif kind == "one":
        a, h = big, big
    elif kind == "house":
        a, h = rng.randint(1, 4), 3
    elif kind == "distinct":
        t, a, h = 1, big - i, rng.randint(1, big)
    elif kind == "big":
        a, h = big - rng.randint(0, 30), big - rng.randint(0, 30)
    else:
        a, h = rng.randint(1, 3), rng.randint(1, 3)
    print(t, a, h)
