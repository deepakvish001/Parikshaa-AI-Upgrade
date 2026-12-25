import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, k = A[1], A[2], A[3]
if kind == "random":
    gain = arr(n, 1, 20)
    rest = arr(n, 0, min(n, 4))
elif kind == "equal":
    gain = [5] * n
    rest = arr(n, 0, min(n, 3))
elif kind == "blocked":
    gain = arr(n, 1, 30)
    rest = [n] * n
elif kind == "zero":
    gain = arr(n, 1, 30)
    rest = [0] * n
elif kind == "bait":
    gain = [10 if i % 3 == 1 else 7 for i in range(n)]
    rest = [1 if i % 3 == 1 else 0 for i in range(n)]
elif kind == "huge":
    gain = [10**9] * n
    rest = [0] * n
elif kind == "bigvals":
    gain = arr(n, 10**9 - 1000, 10**9)
    rest = arr(n, 0, 5)
else:
    gain = arr(n, 1, 10**9)
    rest = arr(n, 0, min(n, A[4] if len(A) > 4 else 50))
rest = [min(r, n) for r in rest]
print(n, k)
print(*gain)
print(*rest)
