import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 0, hi)
elif kind == "equal":
    a = [hi] * n
elif kind == "high":
    a = [hi - rng.randint(0, min(hi, 2)) for _ in range(n)]
elif kind == "zigzag":
    a = [hi if i % 2 == 0 else rng.randint(0, min(hi, 1)) for i in range(n)]
elif kind == "sorted":
    a = sorted(arr(n, 0, hi))
elif kind == "wrap":
    a = [0] * n
    for i in range(-(n // 3) - 1, n // 3 + 1):
        a[i] = hi
elif kind == "hill":
    half = n // 2
    a = [hi * min(i, n - i) // max(half, 1) for i in range(n)]
    shift = rng.randrange(n)
    a = a[shift:] + a[:shift]
elif kind == "floor":
    low = hi // 2
    a = [rng.randint(low, hi) for _ in range(n)]
else:
    a = [rng.choice([0, hi]) for _ in range(n)]
print(n)
print(*a)
