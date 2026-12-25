import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 8)
elif kind == "slot":
    a = [i if rng.random() < 0.7 else rng.randint(1, 30) for i in range(1, n + 1)]
elif kind == "double":
    a = [min(i * rng.choice([1, 2, 3, 6]), 100000 - 100000 % i) for i in range(1, n + 1)]
elif kind == "composite":
    a = [rng.choice([1, 6, 10, 15, 30, 210]) for _ in range(n)]
elif kind == "same":
    a = list(range(1, n + 1))
elif kind == "ones":
    a = [1] * n
elif kind == "rich":
    a = [rng.choice([30030, 39270, 43890, 46410]) for _ in range(n)]
elif kind == "multiple":
    a = [i * (100000 // i) for i in range(1, n + 1)]
elif kind == "half":
    a = [i + n // 1 if i > n // 2 else i for i in range(1, n + 1)]
else:
    a = arr(n, 1, 100000)
print(len(a))
print(*a)
