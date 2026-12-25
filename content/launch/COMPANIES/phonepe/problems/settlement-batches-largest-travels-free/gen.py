import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
hi = 10**7
if kind == "small":
    a = arr(n, 1, 9)
elif kind == "equal":
    a = [rng.choice([1, 5, hi])] * n
elif kind == "two":
    a = [rng.choice([1, 100]) for _ in range(n)]
elif kind == "up":
    a = sorted(arr(n, 1, 1000))
elif kind == "spikes":
    a = [rng.choice([1, 2, 3, 1000000]) for _ in range(n)]
else:
    a = arr(n, hi // 2, hi)
if len(A) > 3:
    k = min(n, A[3])
else:
    k = rng.choice([1, max(1, n // 2), n, rng.randint(1, n), max(1, n - 1), min(n, 2)])
print(n, k)
print(*a)
