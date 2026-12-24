import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p, kind = A[1], A[2], A[3], A[4]
print(r, c)
if kind == "ring":
    for i in range(r):
        if i == 0 or i == r - 1:
            print("." * c)
        elif i == 1 or i == r - 2:
            print("." + "#" * (c - 2) + ".")
        else:
            print(".#" + "." * (c - 4) + "#.")
else:
    for i in range(r):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(c)))
