import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
size = 0
for i in range(q):
    if kind == "ask":
        t = 1 if i < q // 2 else 6
    elif kind == "mix":
        t = rng.randint(1, 7)
    elif kind == "temp":
        t = rng.choice([2, 2, 6, 1])
    elif kind == "value":
        t = rng.choice([1, 3, 5, 5, 6])
    elif kind == "clone":
        t = rng.choice([1, 7, 7, 4, 6])
    else:
        t = rng.choice([1, 4, 4, 3, 6])
    s = rng.randint(1, 5 if q < 30 else 1000)
    a = rng.randint(0, 5 if q < 30 else 1000)
    if t == 1:
        print(1, s)
        size += 1
    elif t == 2:
        print(2, s, a, rng.randint(0, 1000 if q >= 30 else 5))
    elif t in (3, 5):
        print(t, a)
    elif t == 4:
        print(4)
        size = max(0, size - 1)
    elif t == 6:
        print(6)
    else:
        i2 = rng.randint(1, size + 1)
        print(7, i2)
        if i2 <= size:
            size += 1
