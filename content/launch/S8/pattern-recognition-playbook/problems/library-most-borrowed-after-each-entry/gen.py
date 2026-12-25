import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, books, back = A[1], A[2], A[3]
print(q)
out = []
for i in range(q):
    if back < 0:
        print("+", i + 1)
    elif out and rng.randint(1, 100) <= back:
        x = out.pop(rng.randrange(len(out)))
        print("-", x)
    else:
        x = rng.randint(1, books)
        out.append(x)
        print("+", x)
