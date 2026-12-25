import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, -9, 9)
elif kind == "two":
    a = [rng.choice([-5, 5]) for _ in range(n)]
elif kind == "negative":
    a = arr(n, -7, 0)
elif kind == "positive":
    a = arr(n, 0, 7)
elif kind == "latebig":
    k = max(1, n // 2)
    a = arr(k, -6, 1) + arr(n - k, 3, 9)
    if a[k:]:
        a[-1] = -rng.randint(8, 20)
elif kind == "large":
    a = arr(n, -10**6, 10**6)
elif kind == "drain":
    a = arr(n, -10**6, -999000)
elif kind == "alt":
    a = [(10**6 if i % 2 else -10**6) for i in range(n)]
elif kind == "tail":
    a = arr(n - 1, -10**5, 10**4) + [10**6]
elif kind == "dip":
    h = n // 2
    a = arr(h, -10**6, -900000) + arr(n - h, 900000, 10**6)
    a[-1] = -10**6
else:
    a = arr(n, -100, 100)
print(n)
print(*a)
