import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, C, kind, top = A[1], A[2], A[3], A[4]
a = arr(n, 0, top)
if kind == "down":
    a = [top * (n - i) // n for i in range(n)]
elif kind == "up":
    a = [top * i // n for i in range(n)]
elif kind == "burst":
    a = [top if rng.random() < 0.15 else rng.randint(0, 1) for _ in range(n)]
elif kind == "zero":
    a = [0] * n
elif kind == "full":
    a = [top] * n
elif kind == "first":
    a = [top if i < max(1, n // 10) else 0 for i in range(n)]
elif kind == "last":
    a = [top if i >= n - max(1, n // 10) else 0 for i in range(n)]
elif kind == "hill":
    a = [top * min(i, n - i) * 2 // n for i in range(n)]
elif kind == "valley":
    a = [top - top * min(i, n - i) * 2 // n for i in range(n)]
elif kind == "waves":
    size = max(2, n // 12)
    a = [top if i // size % 2 else rng.randint(0, max(1, top // 9)) for i in range(n)]
elif kind == "saw":
    size = max(3, n // 7)
    a = [top * (i % size) // size for i in range(n)]
print(n, C)
print(*a)
