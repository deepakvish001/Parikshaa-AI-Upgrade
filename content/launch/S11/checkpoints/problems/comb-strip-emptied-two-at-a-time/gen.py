import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, top = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 0, top)
elif kind == "equal":
    a = [top] * n
elif kind == "comb":
    a = [top if i % 2 == 0 else 0 for i in range(n)]
elif kind == "combodd":
    a = [top if i % 2 == 1 else 0 for i in range(n)]
elif kind == "lastbig":
    a = arr(n - 1, 0, max(1, top // 10)) + [top]
elif kind == "up":
    a = sorted(arr(n, 0, top))
elif kind == "down":
    a = sorted(arr(n, 0, top), reverse=True)
elif kind == "two":
    a = [rng.choice([0, top]) for _ in range(n)]
elif kind == "peaks":
    a = [top if i % 3 == 1 else rng.randint(0, 1) for i in range(n)]
else:
    x = [rng.randint(0, top // 2) for _ in range(n - 1)]
    a = [(x[i - 1] if i else 0) + (x[i] if i < n - 1 else 0) for i in range(n)]
print(n)
print(*a)
