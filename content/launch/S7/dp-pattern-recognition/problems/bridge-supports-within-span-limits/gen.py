import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, price = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
if A[0] >= 40:
    n = top
low = rng.randint(1, max(1, n // 3))
high = rng.randint(low, n)
if A[0] == 42:
    low, high = 2, 7
if A[0] >= 50:
    low, high = 1, n // 2
print(n, low, high)
if n > 1:
    print(*[rng.randint(0, price) for _ in range(n - 1)])
