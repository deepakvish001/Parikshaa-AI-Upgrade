import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, low, high, distinct = A[1], A[2], A[3], A[4]
print(n)
if distinct:
    print(*rng.sample(range(low, high + 1), n))
else:
    print(*arr(n, low, high))
