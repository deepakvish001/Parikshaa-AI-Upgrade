import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 8)
elif kind == "wide":
    a = arr(n, 0, 10**6)
elif kind == "flat":
    a = [rng.randint(0, 3)] * n
elif kind == "down":
    a = sorted(arr(n, 0, 10**6), reverse=True)
elif kind == "up":
    a = sorted(arr(n, 0, 10**6))
elif kind == "two":
    a = arr(n, 4, 5)
elif kind == "pairs":
    a = []
    top = 10**6
    while len(a) < n:
        top -= 2
        a += [top, top + 1]
    a = a[:n]
elif kind == "late":
    a = sorted(arr(n, 10, 10**6 - 1), reverse=True)
    if n >= 3:
        a[-2:] = [a[-1] + 0, a[-1]]
        a[-3] = 0
        a[-2] = 5
        a[-1] = 6
else:
    a = []
    top = 10**6
    while len(a) < n - 1:
        top -= 2
        a += [top, top + 1]
    a = a[:n - 1] + [10**6]
print(len(a))
print(*a)
