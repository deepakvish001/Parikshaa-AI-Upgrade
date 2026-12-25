import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind = A[1], A[2]
names = ["asha", "bilal", "chitra", "dev", "esha", "farid"]
things = ["bag", "box", "trunk", "kit", "bat", "bucket"]
print(m)
for _ in range(m):
    if kind == "empty":
        c = rng.randint(0, 1)
    elif kind == "long":
        c = 13
    elif kind == "three":
        c = 3
    else:
        c = rng.randint(0, 6)
    row = []
    for j in range(c):
        blank = j < 3 and (kind == "blank" or (kind != "full" and rng.randint(1, 3) == 1))
        if blank:
            row.append("?")
        elif j == 0:
            row.append(rng.choice(names))
        elif j == 1:
            row.append(rng.randint(100, 999))
        elif j == 2:
            row.append(0 if kind == "midnight" or rng.randint(1, 5) == 1 else rng.randint(0, 23))
        else:
            row.append(rng.choice(things))
    print(c, *row)
