import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "left":
    k = 0
elif kind == "right":
    k = n
elif kind == "near":
    k = rng.choice([1, max(0, n - 1)])
elif kind == "mid":
    k = n // 2
else:
    k = rng.randint(0, n)
print(n, k)
for side in range(2):
    if kind == "big":
        print(*[999] * n)
    elif kind == "zero" and side == 0:
        print(*[0] * n)
    else:
        print(*arr(n, 0, 999))
