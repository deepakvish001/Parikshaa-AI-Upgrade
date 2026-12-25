import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, k = A[1], A[2]
print(n, k)
for i in range(n):
    d = {"same": 3, "long": 9 if i % max(k, 1) == 0 else 1}.get(kind, rng.randint(1, 9))
    j = {"jam": 1, "clean": 0}.get(kind, 1 if rng.randint(1, 4) == 1 else 0)
    print(d, j, rng.randint(1, 1000000))
