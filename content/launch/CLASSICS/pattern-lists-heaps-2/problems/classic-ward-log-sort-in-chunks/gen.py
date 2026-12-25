import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m, f = 1, 2
top = 999999
if kind == "random":
    m = rng.randint(1, max(1, n // 2 + 1))
    f = rng.randint(2, 5)
    values = arr(n, 0, top if n > 50 else 30)
elif kind == "ones":
    f = rng.randint(2, 4)
    values = arr(n, 0, 20)
elif kind == "fits":
    m = min(100000, n + rng.randint(0, 3))
    f = rng.randint(2, 5)
    values = arr(n, 0, 20)
elif kind == "short":
    m = rng.randint(2, max(2, n - 1))
    f = 2
    values = arr(n, 0, 9)
elif kind == "equal":
    m = rng.randint(1, 3)
    f = 3
    values = [rng.randint(0, top)] * n
elif kind == "reversed":
    m = rng.randint(1, max(1, n // 3))
    f = rng.randint(2, 4)
    values = sorted(arr(n, 0, top), reverse=True)
elif kind == "wide":
    f = n + 1 if n < 100000 else 100000
    values = arr(n, 0, top)
elif kind == "two":
    f = 2
    values = arr(n, 0, top)
elif kind == "full":
    m = n
    values = sorted(arr(n, top - 5000, top), reverse=True)
elif kind == "square":
    m, f = 1, 317
    values = arr(n, 0, top)
print(n, m, f)
print(*values)
