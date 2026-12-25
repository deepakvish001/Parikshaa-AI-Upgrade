import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 10**9)
elif kind == "small":
    a = arr(n, 0, 4)
elif kind == "two":
    a = arr(n, 1, 2)
elif kind == "equal":
    a = [rng.choice([0, 10**9])] * n
elif kind == "up":
    a = sorted(arr(n, 0, 10**9))
elif kind == "down":
    a = sorted(arr(n, 0, 10**9), reverse=True)
elif kind == "comeback":
    a = sorted(arr(n - 1, 0, 1000), reverse=True) + [10**9]
elif kind == "wall":
    a = [10**9] + sorted(arr(n - 1, 0, 10**6))
elif kind == "plateau":
    a = [10**9] + [7] * (n - 1)
else:
    a = []
    step = max(2, n // 5)
    while len(a) < n:
        a += [1000 + len(a)] + list(range(min(step, n)))
    a = a[:n]
print(len(a))
print(*a)
