import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p = A[1], A[2], A[3]
print(r, c)
for _ in range(r):
    row = ["#"] * c
    if rng.randint(1, 100) > p:
        for _ in range(rng.randint(1, max(1, c // 2))):
            row[rng.randrange(c)] = "."
    print("".join(row))
