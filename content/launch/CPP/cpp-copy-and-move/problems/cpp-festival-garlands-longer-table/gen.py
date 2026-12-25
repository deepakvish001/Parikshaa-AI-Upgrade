import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q, m, adds = A[1], A[2], A[3], A[4]
print(q)
size = 0
made = 0
for step in range(q):
    if kind == "grow":
        t = 1 if made < adds else 3
    elif kind == "erase":
        t = rng.choice([1, 1, 4, 6])
    elif kind == "copy":
        t = rng.choice([1, 2, 2, 3, 4])
    else:
        t = rng.choice([1, 1, 2, 3, 4, 5, 6])
    if t in (1, 2) and made >= adds:
        t = rng.choice([3, 4, 6])
    if t != 1 and t != 3 and size == 0:
        t = 1 if made < adds else 3
    if t == 1:
        made += 1
        size += 1
        print(1, m if kind in ("grow", "max") else rng.randint(1, m), 1000000 if kind == "max" else rng.randint(0, 50))
    elif t == 2:
        made += 1
        print(2, rng.randrange(size))
        size += 1
    elif t == 3:
        print(3)
    else:
        i = rng.choice([0, size - 1, rng.randrange(size)])
        if t == 4:
            size -= 1
            print(4, i)
        elif t == 5:
            print(5, i, rng.choice([0, m - 1]), rng.randint(0, 50))
        else:
            print(6, i)
