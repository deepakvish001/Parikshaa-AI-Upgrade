import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    if kind == "small":
        a, b = rng.randint(1, 60), rng.randint(1, 60)
    elif kind == "single":
        a = b = rng.randint(1, 80)
    elif kind == "edge":
        k = rng.randint(1, 8)
        v = max(1, k * k * rng.choice([1, 2]) + rng.randint(-1, 1))
        a, b = v, max(1, v + rng.randint(-2, 2))
    elif kind == "huge":
        a, b = rng.randint(1, 10**18), rng.randint(1, 10**18)
    elif kind == "near":
        k = rng.randint(999000000, 999999999)
        v = k * k * 1
        if i % 2:
            k = rng.randint(700000000, 707106781)
            v = 2 * k * k
        v += rng.choice([-1, 0, 1])
        a, b = rng.choice([(1, v), (v, v), (v, min(10**18, v + 5))])
    else:
        a, b = 1, 10**18 - rng.randint(0, 3)
    print(min(a, b), max(a, b))
