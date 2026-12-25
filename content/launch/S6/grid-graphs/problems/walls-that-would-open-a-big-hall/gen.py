import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, p = A[1], A[2], A[3], A[4]
print(n, m, k)
if p < 0:
    for i in range(n):
        print("." * m if i % 2 == 0 else "." + "#" * (m - 1))
else:
    for _ in range(n):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(m)))
