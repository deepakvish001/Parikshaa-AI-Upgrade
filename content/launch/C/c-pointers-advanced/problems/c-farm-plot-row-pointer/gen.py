import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


_, rows, q, kind = A
print(rows)
for r in range(rows):
    if kind == "nines":
        print(*[9] * 5)
    elif kind == "zeros":
        print(*[0] * 5)
    else:
        print(*arr(5, 0, 9))
print(q)
for i in range(q):
    pick = rng.random()
    r = rng.randint(1, rows)
    if kind == "onebed":
        r = rows
    c = rng.randint(1, 5)
    if kind == "writes":
        if i % 1500 == 1499:
            print(4)
        else:
            print(1, r, c, rng.randint(0, 9))
    elif pick < 0.45:
        print(1, r, c, rng.randint(0, 9))
    elif pick < 0.65:
        print(2, r)
    elif pick < 0.85:
        print(3, c)
    else:
        print(4)
