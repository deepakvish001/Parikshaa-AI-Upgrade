import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "ones":
    a = [1] * n
elif kind == "mostly":
    a = [1 if rng.random() < 0.85 else rng.randint(2, 3) for _ in range(n)]
elif kind == "small":
    a = arr(n, 1, 3)
elif kind == "twos":
    a = [2] * n
elif kind == "blocks":
    a = [1 if (i // 7) % 2 == 0 else rng.randint(2, 5) for i in range(n)]
elif kind == "big":
    a = arr(n, 900000, 1000000)
else:
    a = arr(n, 1, 6)
print(n)
print(*a)
