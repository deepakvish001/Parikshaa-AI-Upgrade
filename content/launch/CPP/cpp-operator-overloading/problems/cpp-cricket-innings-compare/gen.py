import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind == "few":
        print(rng.randint(0, 2), rng.randint(1, 3))
    elif kind == "sameruns":
        print(50, rng.randint(1, 6))
    elif kind == "rising":
        print(min(500, i // 3), max(1, 500 - i % 3 * 7 - i // 10))
    elif kind == "equal":
        print(7, 9)
    else:
        print(rng.randint(0, 500), rng.randint(1, 500))
