import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if k == 0:
    k = rng.randint(1, n // 3)
if kind == "random":
    a = arr(n, 1, 10**5)
elif kind == "tiny":
    a = arr(n, 1, 3)
elif kind == "two":
    a = [rng.choice([1, 9]) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 10**5)] * n
elif kind == "top":
    a = [10**5] * n
elif kind == "up":
    a = sorted(arr(n, 1, 10**5))
elif kind == "down":
    a = sorted(arr(n, 1, 10**5), reverse=True)
elif kind == "trap":
    a = [1] * n
    for s in range(0, n - 4 * k + 1, 6 * k):
        for i in range(k):
            a[s + i] = 5
        for i in range(k, 2 * k):
            a[s + i] = 9
        for i in range(2 * k, 3 * k):
            a[s + i] = 8
        for i in range(3 * k, 4 * k):
            a[s + i] = 5
elif kind == "period":
    a = [(i % (k + 1)) + 1 for i in range(n)]
else:
    a = [rng.randint(99000, 10**5) for _ in range(n)]
print(n, k)
print(*a)
