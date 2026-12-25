import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, -9, 9)
elif kind == "two":
    a = [rng.choice([-1, 1]) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(-9, 9)] * n
elif kind == "sorted":
    a = sorted(arr(n, -9, 9))
elif kind == "falling":
    a = sorted(rng.sample(range(-9, 10), n), reverse=True)
elif kind == "distinct":
    a = sorted(rng.sample(range(-9, 10), n))
elif kind == "nearly":
    a = sorted(rng.sample(range(-9, 10), n))
    i = rng.randrange(n - 1)
    a[i], a[i + 1] = a[i + 1], a[i]
else:
    a = [rng.randint(0, 4) for _ in range(n)]
print(n)
print(*a)
