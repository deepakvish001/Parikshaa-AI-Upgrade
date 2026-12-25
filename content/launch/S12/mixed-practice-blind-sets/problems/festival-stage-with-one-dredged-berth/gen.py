import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, hi = A[1], A[2], A[3]
if kind == "random":
    d = arr(n, 1, hi)
elif kind == "equal":
    d = [hi] * n
elif kind == "two":
    d = [rng.choice([1, hi]) for _ in range(n)]
elif kind == "rise":
    d = sorted(arr(n, 1, hi))
elif kind == "fall":
    d = sorted(arr(n, 1, hi), reverse=True)
elif kind == "holes":
    d = [hi] * n
    for _ in range(max(1, n // 10)):
        d[rng.randrange(n)] = 1
elif kind == "hill":
    d = [min(hi, min(i, n - 1 - i) + 1) for i in range(n)]
elif kind == "valley":
    d = [max(1, hi - min(i, n - 1 - i)) for i in range(n)]
else:
    d = [hi] * n
    d[n // 2] = 1
print(n)
print(*d)
