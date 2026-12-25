import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, -10, 10)
elif kind == "tiny":
    a = arr(n, -2, 2)
elif kind == "zeros":
    a = [rng.choice([0, 0, 1, -1]) for _ in range(n)]
elif kind == "negative":
    a = arr(n, -9, -1)
elif kind == "positive":
    a = arr(n, 0, 9)
elif kind == "zigzag":
    v = rng.randint(1, 5)
    a = [-v if i % 2 == 0 else v for i in range(n)]
elif kind == "big":
    a = arr(n, -10000, 10000)
elif kind == "allmin":
    a = [-10000] * n
elif kind == "latedrop":
    a = [10000] * (n // 2) + [-10000] * (n - n // 2)
elif kind == "lastneg":
    a = arr(n - 1, 0, 9) + [-10000]
else:
    a = [-10000 if i == 0 else rng.randint(0, 3) for i in range(n)]
print(n)
print(*a)
