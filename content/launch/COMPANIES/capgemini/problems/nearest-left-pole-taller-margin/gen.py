import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**6
if kind == "small":
    h, d = arr(n, 1, 9), rng.randint(1, 4)
elif kind == "mid":
    h, d = arr(n, 1, 30), rng.randint(3, 12)
elif kind == "two":
    h, d = [rng.choice([3, 7]) for _ in range(n)], rng.choice([3, 4, 5])
elif kind == "down":
    h, d = sorted(arr(n, 1, 25), reverse=True), rng.randint(1, 6)
elif kind == "up":
    h, d = sorted(arr(n, 1, 25)), rng.randint(1, 4)
elif kind == "waves":
    h, d = [20 - 2 * (i % 7) + rng.randint(0, 2) for i in range(n)], rng.randint(1, 9)
elif kind == "random":
    h, d = arr(n, 1, big), rng.randint(1, big // 2)
elif kind == "near":
    h, d = arr(n, 1, big), 1
elif kind == "slope":
    h, d = [big - i for i in range(n)], big
elif kind == "slope_mid":
    h, d = [big - i for i in range(n)], n // 2
elif kind == "tall_first":
    h, d = [big] + sorted(arr(n - 1, 1, big // 2), reverse=True), big // 2
elif kind == "flat":
    h, d = [big] * n, 1
else:
    h, d = [i + 1 for i in range(n)], 1
print(n, d)
print(*h)
