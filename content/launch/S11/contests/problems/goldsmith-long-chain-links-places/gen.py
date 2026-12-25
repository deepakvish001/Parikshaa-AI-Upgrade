import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
seen = []
def stretch():
    if kind == "whole":
        return rng.randint(1, min(3, n)), n - rng.randint(0, min(2, n - 3 if n > 3 else 0))
    if kind == "single":
        l = rng.randint(1, n)
        return l, l
    if kind == "half":
        c = max(1, n // 2)
        l = rng.randint(1, n - c + 1)
        return l, l + c - 1
    if kind == "front":
        l = rng.randint(1, min(n, 5))
        return l, rng.randint(l, n)
    a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)
for i in range(q):
    pick = rng.random()
    if i == q - 1:
        kindof = 3
    elif kind == "many":
        kindof = 1 if pick < 0.45 else 2 if pick < 0.9 else 3 if pick < 0.95 else 4
    elif kind == "turns":
        kindof = 1 if pick < 0.7 else 3 if pick < 0.85 else 4
    elif kind == "moves":
        kindof = 2 if pick < 0.7 else 3 if pick < 0.85 else 4
    else:
        kindof = 1 if pick < 0.3 else 2 if pick < 0.6 else 3 if pick < 0.8 else 4
    if kindof == 1:
        print(1, *stretch())
    elif kindof == 2:
        l, r = stretch()
        top = n - (r - l + 1) + 1
        print(2, l, r, rng.choice([1, top, rng.randint(1, top), rng.randint(1, top)]))
    elif kindof == 3:
        print(3, rng.choice([1, n, rng.randint(1, n), rng.randint(1, n)]))
    else:
        print(4, rng.choice([1, n, rng.randint(1, n), rng.randint(1, n)]))
