import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, total = A[2], A[3]
if kind == "ones":
    c = [1] * n
elif kind == "equal":
    c = [total // n] * n
elif kind == "big":
    c = [1] * n
    c[rng.randrange(n)] = total - n + 1
elif kind == "rare":
    c = [max(1, (total - 1) // max(1, n - 1))] * n
    c[0] = 1
    for i in range(1, n):
        c[i] = (total - 1) // (n - 1)
else:
    c = [1] * n
    for _ in range(total - n):
        c[rng.randrange(n)] += 1
print(n)
print(*c)
