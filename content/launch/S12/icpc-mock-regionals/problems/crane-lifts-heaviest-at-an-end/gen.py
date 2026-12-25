import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 4)
elif kind == "two":
    a = [rng.choice([2, 9]) for _ in range(n)]
elif kind == "same":
    a = [7] * n
elif kind == "up":
    a = sorted(arr(n, 1, 10**6))
elif kind == "down":
    a = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "wide":
    a = arr(n, 1, 10**6)
elif kind == "perm":
    a = perm(n)
elif kind == "peaks":
    a = [1000000 if rng.random() < 0.02 else rng.randint(1, 3) for _ in range(n)]
elif kind == "valley":
    a = [abs(n // 2 - i) + 1 for i in range(n)]
elif kind == "hill":
    a = [n - abs(n // 2 - i) for i in range(n)]
else:
    a = [1 + i % 3 for i in range(n)]
print(n)
print(*a)
