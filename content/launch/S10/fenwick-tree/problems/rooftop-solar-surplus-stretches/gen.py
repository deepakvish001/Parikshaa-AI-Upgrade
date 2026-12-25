import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, kind = A[1], A[2], A[3]
print(n, L)
if kind == "zero":
    b = [0] * n
elif kind == "flip":
    b = [3 if i % 2 == 0 else -3 for i in range(n)]
elif kind == "up":
    b = [10**6] * n
elif kind == "down":
    b = [-10**6] * n
elif kind == "swing":
    half = n // 2
    b = [10**6] * half + [-10**6] * (n - half)
elif kind == "big":
    b = [rng.randint(-10**6, 10**6) for _ in range(n)]
elif kind == "drift":
    b = [rng.randint(9 * 10**5, 10**6) for _ in range(n)]
else:
    b = [rng.randint(-3, 3) for _ in range(n)]
print(*b)
