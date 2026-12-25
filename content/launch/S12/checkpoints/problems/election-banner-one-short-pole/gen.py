import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
M = 10**9 if n < 50000 else 10**7
if kind == "random":
    h = arr(n, 1, M)
elif kind == "small":
    h = arr(n, 1, 6)
elif kind == "two":
    h = [rng.choice([3, 10]) for _ in range(n)]
elif kind == "equal":
    h = [M] * n
elif kind == "up":
    h = sorted(arr(n, 1, M))
elif kind == "down":
    h = sorted(arr(n, 1, M), reverse=True)
elif kind == "dips":
    h = arr(n, M - 1000, M)
    for _ in range(max(1, n // 7)):
        h[rng.randrange(n)] = rng.randint(1, 5)
elif kind == "onedip":
    h = [M] * n
    h[rng.randrange(n)] = 1
elif kind == "twodips":
    h = [rng.randint(50, 60) for _ in range(n)]
    h[n // 3] = 1
    h[2 * n // 3] = 2
else:
    mid = n // 2
    h = [1 + abs(i - mid) * (M // n) for i in range(n)]
print(n)
print(*h)
