import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]


def block(longest):
    length = rng.randint(1, max(1, min(n, longest)))
    left = rng.randint(1, n - length + 1)
    return left, left + length - 1


offers = []
for i in range(q):
    w = rng.randint(1, top)
    if kind == "random":
        x, y = block(n), block(n)
    elif kind == "short":
        x, y = block(3), block(3)
    elif kind == "points":
        x, y = block(1), block(1)
    elif kind == "gap":
        x = block(2)
        y = block(2)
        if i == q - 1:
            x, y = (1, 1), (1, n)
            w = top
    elif kind == "whole":
        x, y = (1, n), (1, n)
    elif kind == "huge":
        x, y = (1, max(1, n - rng.randint(0, 2))), (rng.randint(1, min(n, 3)), n)
    elif kind == "points_all":
        v = i % max(1, n - 1) + 1
        x, y = (v, v), (min(n, v + 1), min(n, v + 1))
        w = top - rng.randint(0, 3)
    elif kind == "halves":
        half = max(1, n // 2)
        x, y = block(n), block(n)
        x = (min(x[0], half), min(x[1], half))
        y = (min(y[0], half), min(y[1], half))
    else:
        x, y = block(n // 4 + 1), block(n // 4 + 1)
        w = max(1, top - i)
    if rng.random() < 0.5:
        x, y = y, x
    offers.append((*x, *y, w))
rng.shuffle(offers)
print(n, q)
for offer in offers:
    print(*offer)
