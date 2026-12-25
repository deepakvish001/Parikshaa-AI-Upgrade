import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "small":
    a = arr(n, 0, 7)
elif kind == "zero":
    a = [0] * n
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "bit":
    b = 1 << rng.randint(0, 29)
    a = [rng.choice([0, b]) for _ in range(n)]
elif kind == "rising":
    a = sorted(arr(n, 0, 31))
elif kind == "falling":
    a = sorted(arr(n, 0, 31), reverse=True)
elif kind == "wide":
    a = arr(n, 0, top)
elif kind == "low":
    a = [rng.choice([1 << 29, 0, 0])] + arr(n - 1, 0, 3) if n > 1 else [1]
elif kind == "spread":
    a = [rng.choice([0, 1, 1 << 14, 1 << 29]) for _ in range(n)]
elif kind == "powers":
    a = [1 << (i * 30 // n) for i in range(n)]
elif kind == "spike":
    a = [0] * n
    a[n // 2] = top
elif kind == "ones":
    a = [1] * n
print(n)
print(*a)
