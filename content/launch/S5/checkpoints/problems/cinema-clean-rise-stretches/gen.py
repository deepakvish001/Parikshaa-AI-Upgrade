import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, kind = A[1], A[2], A[3]
print(n)
if kind == "random":
    print(*arr(n, 1, hi))
elif kind == "up":
    print(*range(1, n + 1))
elif kind == "drift":
    print(*[i + rng.randint(1, hi) for i in range(n)])
else:
    print(*[1] * n)
