import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = int(A[2])
big = int(A[3])
b = rng.randint(2, 10)
if kind == "random":
    xs = [rng.randint(-big, big) for _ in range(n)]
elif kind == "swing":
    xs = [big - rng.randint(0, 3) if i % 2 == 0 else -big + rng.randint(0, 3) for i in range(n)]
elif kind == "shrink":
    xs = [rng.randint(-big, big) if i % 2 == 0 else rng.randint(-1, 1) for i in range(n)]
elif kind == "same":
    v = rng.randint(-big, big)
    xs = [v] * n
elif kind == "binary":
    b = 2
    xs = [rng.randint(-big, big) for _ in range(n)]
else:
    b = 2
    xs = [(-big if i % 2 == 0 else 0) for i in range(n)]
print(b, n)
print(*xs)
