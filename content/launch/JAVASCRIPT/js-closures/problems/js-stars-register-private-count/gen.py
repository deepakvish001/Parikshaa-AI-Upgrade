import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
w = {"add": [8, 1, 1], "remove": [2, 7, 1], "prank": [4, 2, 4], "mix": [4, 4, 2]}[kind]
for _ in range(q):
    op = rng.choices([1, 2, 3], weights=w)[0]
    s = rng.randint(1, n)
    if op == 3:
        print(op, s, rng.choice([0, 1, 1000000, rng.randint(0, 50)]))
    else:
        print(op, s)
