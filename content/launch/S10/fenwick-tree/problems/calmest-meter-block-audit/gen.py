import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
print(n, k)
if kind == "up":
    r = list(range(1, n + 1))
elif kind == "down":
    r = list(range(n, 0, -1))
elif kind == "same":
    r = [7] * n
elif kind == "two":
    r = [rng.randint(1, 2) for _ in range(n)]
elif kind == "waves":
    r = [1 + (i % 5) for i in range(n)]
elif kind == "big":
    r = [rng.randint(10**9 - 10**6, 10**9) for _ in range(n)]
else:
    r = [rng.randint(1, 8) for _ in range(n)]
print(*r)
