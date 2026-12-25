import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "ring":
    s = 1
    to = [i % n + 1 for i in range(1, n + 1)]
elif mode == "tail":
    s = 1
    back = rng.randint(n // 3 + 1, n)
    to = [i + 1 for i in range(1, n)] + [back]
else:
    s = rng.randint(1, n)
    to = [rng.randint(1, n) for _ in range(n)]
top = A[3]
k = rng.randint(top // 2, top)
print(n, s, k)
print(*to)
