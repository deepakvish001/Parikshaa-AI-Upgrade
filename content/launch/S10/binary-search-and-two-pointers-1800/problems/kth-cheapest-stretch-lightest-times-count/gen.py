import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, kmode = A[1], A[2], A[3]
top = 10**6
if kind == "random":
    w = arr(n, 1, top)
elif kind == "small":
    w = arr(n, 1, 5)
elif kind == "two":
    w = [rng.choice([2, 5]) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, top)] * n
elif kind == "top":
    w = [top] * n
elif kind == "sorted":
    w = sorted(arr(n, 1, top))
elif kind == "reversed":
    w = sorted(arr(n, 1, top), reverse=True)
elif kind == "heavy":
    w = arr(n, top - 100, top)
else:
    w = [1 if rng.random() < 0.01 else top for _ in range(n)]
total = n * (n + 1) // 2
if kmode == "first":
    k = 1
elif kmode == "last":
    k = total
elif kmode == "mid":
    k = (total + 1) // 2
elif kmode == "high":
    k = rng.randint(total - total // 20, total)
else:
    k = rng.randint(1, total)
print(n, k)
print(*w)
