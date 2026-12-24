import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, top, mode = A[1], A[2], A[3], A[4]
print(n, d)
if mode == 1:
    print(*[top - i * (top // n) for i in range(n)])
else:
    print(*arr(n, 0, top))
