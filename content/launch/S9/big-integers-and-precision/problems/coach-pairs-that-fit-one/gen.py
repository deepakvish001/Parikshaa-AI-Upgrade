import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
print(n)
for i in range(n):
    if kind == "near":
        if i % 2 == 0:
            b = top - rng.randrange(min(50, top - 1))
            a = rng.randrange(1, b)
            print(a, b)
            keep = (a, b)
        else:
            a, b = keep
            c = b - rng.randrange(2)
            print(max(0, min(c, (b - a) * c // b + rng.randrange(2))), c)
    elif kind == "half":
        b = rng.randint(max(2, top // 2), top)
        print(max(0, min(b, b // 2 + rng.randint(-1, 1))), b)
    elif kind == "empty":
        print(0, rng.randint(1, top))
    elif kind == "full":
        b = rng.randint(1, top)
        print(b, b)
    elif kind == "ends":
        b = rng.randint(1, top)
        print(rng.choice([0, b, b // 2]), b)
    else:
        b = rng.randint(1, top)
        print(rng.randint(0, b), b)
