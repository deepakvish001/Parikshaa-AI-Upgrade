import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 10**6
if kind == "small":
    n = 2 * rng.randint(1, 7)
    h = rng.randint(1, 4)
elif kind == "tiny":
    n = [8, 10, 12, 14, 12, 8, 9, 13, 2, 4, 6, 12, 14, 10][int(A[2]) % 14]
    h = [2, 2, 3, 2, 2, 1, 1, 3, 1, 2, 1, 4, 3, 4][int(A[2]) % 14]
elif kind == "big":
    n = 2 * rng.randint(M // 4, M // 2)
    h = rng.randint(1, int(A[2]))
else:
    n, h = int(A[2]), int(A[3])
print(n, h)
