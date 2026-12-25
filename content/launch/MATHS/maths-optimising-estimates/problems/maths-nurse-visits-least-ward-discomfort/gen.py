import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = int(A[2])
if kind == "small":
    a = arr(n, 1, int(A[3]))
    d = arr(n, 1, int(A[4]))
    B = rng.randint(0, sum(d) + 1)
elif kind == "random":
    a = arr(n, 1, 1000)
    d = arr(n, 1, 10**5)
    B = rng.randint(sum(d) // 4, 3 * sum(d) // 4)
elif kind == "full":
    a = [1000] * n
    d = [10**5] * n
    B = int(A[3])
elif kind == "same":
    w = rng.randint(1, 1000)
    a = [w] * n
    d = [10**5] * n
    B = n * 50000 + rng.randint(1, n - 1)
elif kind == "heavy_small":
    a = [1000 if i % 2 == 0 else 1 for i in range(n)]
    d = [rng.randint(1, 50) if i % 2 == 0 else rng.randint(9 * 10**4, 10**5) for i in range(n)]
    B = sum(d) // 2
elif kind == "nearly":
    a = arr(n, 1, 1000)
    d = arr(n, 90000, 10**5)
    B = sum(d) - int(A[3])
print(n, B)
print(*a)
print(*d)
