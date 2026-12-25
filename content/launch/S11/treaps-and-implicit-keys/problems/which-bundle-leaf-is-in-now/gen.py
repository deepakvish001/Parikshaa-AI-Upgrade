import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)


def leaf():
    return rng.randint(1, n)


def other(x):
    y = rng.randint(1, n - 1)
    return y + (y >= x)


cuts = []
for i in range(q):
    mix = {"cuts": [1, 1, 1, 3, 4, 2], "ties": [2, 2, 2, 3, 4, 1], "turns": [2, 1, 3, 3, 4], "ask": [3, 4, 4], "whole": [3, 4]}.get(kind, [1, 2, 3, 4])
    t = rng.choice(mix)
    if i == q - 1:
        t = 3
    if kind == "whole" and i % 50 < 2:
        x = rng.randint(n // 3, n)
        if i % 50 == 0:
            print(1, x)
            cuts.append(x)
        else:
            print(2, cuts[-1], 1, rng.randint(0, 1))
        continue
    if kind == "deep":
        x = rng.randint(max(1, n - 200), n)
        step = i % 4
        if step == 0:
            print(1, 2)
        elif step == 1:
            print(2, 1, 2, 1)
        else:
            print(3, x)
        continue
    x = leaf()
    if t == 1:
        print(1, x)
    elif t == 2:
        y = x if rng.random() < 0.1 else other(x)
        print(2, x, y, rng.randint(0, 1))
    elif t == 3:
        print(3, x)
    else:
        print(4, x, other(x))
