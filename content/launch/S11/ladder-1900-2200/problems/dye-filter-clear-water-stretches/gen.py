import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "ones":
    m = [1] * k
elif kind == "big":
    m = [10**9] * k
elif kind == "two":
    m = [2] * k
else:
    m = [rng.randint(1, 4) for _ in range(k)]
if kind == "blocks":
    drops = [(i // 2) % k + 1 for i in range(n)]
    m = [2] * k
elif kind == "cycle":
    drops = [i % k + 1 for i in range(n)]
elif kind == "swap":
    drops = [[1, 4, 2, 3][i % 4] for i in range(n)]
    m = [3] * k
else:
    drops = arr(n, 1, k)
print(n, k)
print(*m)
print(*drops)
