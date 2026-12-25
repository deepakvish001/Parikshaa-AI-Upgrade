import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
hi, where = A[3], A[4]
if kind == "random":
    w = arr(n, 1, hi)
elif kind == "equal":
    w = [hi] * n
elif kind == "two":
    w = [rng.choice([1, hi]) for _ in range(n)]
elif kind == "rise":
    w = sorted(arr(n, 1, hi))
elif kind == "fall":
    w = sorted(arr(n, 1, hi), reverse=True)
else:
    w = [1] * n
    w[n // 2] = hi
total = n * (n + 1) // 2
if where == "first":
    k = 1
elif where == "last":
    k = total
elif where == "middle":
    k = (total + 1) // 2
elif where == "late":
    k = max(1, total - rng.randint(0, n))
else:
    k = rng.randint(1, total)
print(n, k)
print(*w)
