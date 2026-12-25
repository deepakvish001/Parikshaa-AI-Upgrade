import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
M = 4294967295
start = rng.randint(0, M)
if kind == "tiny":
    start = rng.randint(0, 20)
    g = [rng.randint(0, 9) for _ in range(n)]
elif kind == "edge":
    start = rng.randint(M - 10, M)
    g = [rng.randint(0, 6) for _ in range(n)]
elif kind == "zeros":
    g = [rng.choice([0, 0, 1, M]) for _ in range(n)]
elif kind == "max":
    start = M
    g = [M] * n
elif kind == "half":
    start = 0
    g = [2147483648] * n
else:
    g = [rng.randint(0, M) for _ in range(n)]
print(n, start)
print(*g)
