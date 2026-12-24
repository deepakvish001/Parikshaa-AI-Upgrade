import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "loop":
    to = [i % n + 1 for i in range(1, n + 1)]
elif kind == "tail":
    to = [2] + [i + 1 for i in range(2, n)] + [n - 1]
elif kind == "into":
    to = [2, 1] + [i - 1 for i in range(3, n + 1)]
elif kind == "pairs":
    to = [i + 1 if i % 2 == 1 and i < n else i - 1 for i in range(1, n + 1)]
else:
    to = []
    for i in range(1, n + 1):
        x = rng.randint(1, n - 1)
        to.append(x + 1 if x >= i else x)
print(n)
print(*to)
