import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[2]
n = A[1]
if kind == "small":
    a = arr(n, 0, 9)
elif kind == "two":
    a = [rng.choice([1, 10]) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 9)] * n
elif kind == "zeros":
    a = [rng.choice([0, 0, 0, 5]) for _ in range(n)]
elif kind == "up":
    a = sorted(arr(n, 0, 30))
elif kind == "large":
    a = arr(n, 0, 10 ** 9)
elif kind == "max":
    a = [10 ** 9] * n
elif kind == "pairs":
    a = [10 ** 9 if i % 4 < 2 else 1 for i in range(n)]
elif kind == "singles":
    a = [10 ** 9 if i % 2 == 0 else 999999999 for i in range(n)]
elif kind == "peak":
    a = [10 ** 9 if i % 5 in (1, 2) else rng.randint(9 * 10 ** 8, 10 ** 9) for i in range(n)]
print(n)
print(*a)
