import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
print(n, k)
if kind == "up":
    v = [-1000000 + i * 3 for i in range(n)]
elif kind == "down":
    v = [1000000 - i * 3 for i in range(n)]
elif kind == "big":
    v = [1000000 - rng.randint(0, 5) for _ in range(n)]
elif kind == "neg":
    v = [-rng.randint(1, 1000000) for _ in range(n)]
elif kind == "low":
    v = [-1000000] * n
elif kind == "same":
    v = [7] * n
elif kind == "small":
    v = [rng.randint(-3, 3) for _ in range(n)]
else:
    v = [rng.randint(-1000000, 1000000) for _ in range(n)]
print(*v)
