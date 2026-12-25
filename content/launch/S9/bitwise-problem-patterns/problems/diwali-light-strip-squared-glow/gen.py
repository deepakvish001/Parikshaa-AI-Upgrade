import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "small":
    a = arr(n, 0, 7)
elif kind == "zero":
    a = [0] * n
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "two":
    a = [rng.choice([5, 9]) for _ in range(n)]
elif kind == "bit":
    b = 1 << rng.randint(0, 29)
    a = [rng.choice([0, b]) for _ in range(n)]
elif kind == "high":
    a = [rng.choice([1 << 29, 1, 0]) for _ in range(n)]
elif kind == "mixed":
    a = arr(n, 0, top)
elif kind == "full":
    a = [top] + [0] * (n - 1)
elif kind == "alt":
    v = (1 << 29) - 1
    a = [v if i % 2 == 0 else 0 for i in range(n)]
elif kind == "dense":
    a = arr(n, 9 * 10**8, top)
elif kind == "mid":
    a = [0] * n
    a[n // 2] = 536870911
print(n)
print(*a)
