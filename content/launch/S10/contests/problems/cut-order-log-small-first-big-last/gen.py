import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "random":
    a = arr(n, 1, A[3])
elif kind == "up":
    a = sorted(arr(n, 1, A[3]))
elif kind == "down":
    a = sorted(arr(n, 1, A[3]), reverse=True)
elif kind == "same":
    a = [A[3]] * n
elif kind == "saw":
    a = [(i % A[3]) + 1 for i in range(n)]
elif kind == "drift":
    a = [max(1, min(10**6, i * 8 + rng.randint(0, A[3]))) for i in range(n)]
elif kind == "valley":
    half = n // 2
    a = [500000 - i for i in range(half)] + [500000 + i for i in range(n - half)]
elif kind == "bigends":
    a = [1] + arr(n - 2, 2, A[3]) + [10**6]
else:
    a = []
    while len(a) < n:
        a += sorted(arr(rng.randint(1, A[3]), 1, 10**6))
    a = a[:n]
print(len(a))
print(*a)
