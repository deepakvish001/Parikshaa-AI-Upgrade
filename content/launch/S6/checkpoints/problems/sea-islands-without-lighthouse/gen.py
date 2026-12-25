import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
print(r, c)
if kind == "snake":
    for i in range(r):
        if i % 2 == 0:
            print("#" * c)
        elif i % 4 == 1:
            print("." * (c - 1) + "#")
        else:
            print("#" + "." * (c - 1))
else:
    land, lamp = A[4], A[5]
    for i in range(r):
        row = ""
        for j in range(c):
            if rng.randrange(100) < land:
                row += "L" if rng.randrange(100) < lamp else "#"
            else:
                row += "."
        print(row)
