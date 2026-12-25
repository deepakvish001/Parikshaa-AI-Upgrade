import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, k, hi = A[1], A[2], A[3], A[4]
if kind == "rand":
    a = arr(n, 1, hi)
elif kind == "same":
    a = [hi] * n
elif kind == "spikes":
    a = [hi if rng.random() < 0.3 else rng.randint(1, max(1, hi // 100)) for _ in range(n)]
elif kind == "up":
    a = sorted(arr(n, 1, hi))
elif kind == "down":
    a = sorted(arr(n, 1, hi), reverse=True)
elif kind == "frontbig":
    a = [hi] + arr(n - 1, 1, max(1, hi // 1000))
else:
    a = arr(n, hi - 1, hi)
print(n, k)
print(*a)
