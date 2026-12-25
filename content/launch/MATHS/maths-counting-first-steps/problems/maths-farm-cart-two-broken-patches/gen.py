import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def cell(h, w):
    return rng.randint(1, h), rng.randint(1, w)


if kind in ("tiny", "same", "line", "corner", "ordered"):
    h, w = rng.randint(1, 6), rng.randint(1, 6)
    if kind == "line":
        h = 1
    if kind == "ordered":
        h, w = rng.randint(3, 6), rng.randint(3, 6)
    days = []
    for _ in range(rng.randint(3, 10)):
        a, b = cell(h, w), cell(h, w)
        if kind == "same":
            b = a
        if kind == "corner":
            a = rng.choice([(1, 1), (h, w), (1, w), (h, 1)])
        if kind == "ordered":
            a = (rng.randint(2, h), rng.randint(2, w))
            b = (rng.randint(1, a[0]), rng.randint(1, a[1]))
        days.append(a + b)
else:
    h = w = 100000
    days = []
    for i in range(20000):
        a, b = cell(h, w), cell(h, w)
        if kind == "same":
            b = a
        if kind == "bigordered":
            b = (rng.randint(1, a[0]), rng.randint(1, a[1]))
        if kind == "bigmix" and i % 3 == 0:
            b = a
        if kind == "thin":
            a, b = (rng.randint(1, h), rng.randint(1, 2)), (rng.randint(1, h), rng.randint(1, 2))
        days.append(a + b)
print(h, w, len(days))
for d in days:
    print(*d)
