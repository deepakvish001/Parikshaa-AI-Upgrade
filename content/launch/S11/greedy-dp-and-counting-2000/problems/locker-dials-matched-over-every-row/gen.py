import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 1, 30)
elif kind == "two":
    a = [rng.choice([1, 30]) for _ in range(n)]
elif kind == "near":
    a = arr(n, 14, 16)
elif kind == "equal":
    a = [rng.randint(1, 30)] * n
elif kind == "sorted":
    a = sorted(arr(n, 1, 30))
elif kind == "reversed":
    a = sorted(arr(n, 1, 30), reverse=True)
elif kind == "halves":
    a = [1] * (n // 2) + [30] * (n - n // 2)
elif kind == "alternate":
    a = [1 if i % 2 else 30 for i in range(n)]
elif kind == "skew":
    a = [30 if rng.random() < 0.1 else 1 for _ in range(n)]
print(n)
print(*a)
