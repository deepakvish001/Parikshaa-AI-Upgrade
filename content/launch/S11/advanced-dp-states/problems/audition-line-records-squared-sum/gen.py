import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("small", "two", "equal", "up", "down"):
    n = rng.randint(1, 12)
else:
    n = 50000
big = 10**9
if kind == "small":
    a = arr(n, 1, 8)
elif kind == "two":
    a = arr(n, 1, 2)
elif kind == "equal":
    a = [rng.randint(1, big)] * n
elif kind == "up":
    a = sorted(arr(n, 1, big))
elif kind == "down":
    a = sorted(arr(n, 1, big), reverse=True)
elif kind == "rising":
    a = list(range(1, n + 1))
elif kind == "falling":
    a = list(range(big, big - n, -1))
elif kind == "few":
    a = arr(n, 1, 30)
elif kind == "nearly":
    a = [i + rng.randint(1, 100) for i in range(n)]
elif kind == "zigzag":
    a = [i if i % 2 else n + i for i in range(1, n + 1)]
else:
    a = arr(n, 1, big)
print(n)
print(*a)
