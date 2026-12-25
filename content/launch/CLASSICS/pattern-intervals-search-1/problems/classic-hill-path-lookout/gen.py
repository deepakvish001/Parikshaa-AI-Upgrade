import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def walk(n, lo, hi):
    a = []
    for i in range(n):
        v = rng.randint(lo, hi)
        while a and v == a[-1]:
            v = rng.randint(lo, hi)
        a.append(v)
    return a


if kind == "small":
    a = walk(n, -3, 3)
elif kind == "two":
    a = walk(n, 0, 1)
elif kind == "up":
    a = list(range(-(n // 2), n - n // 2))
elif kind == "down":
    a = list(range(n, 0, -1))
elif kind == "zig":
    a = [(i % 2) * 5 + rng.randint(0, 3) for i in range(n)]
elif kind == "mountain":
    p = rng.randint(0, n - 1)
    a = [i for i in range(p)] + [n + 1] + [n - i for i in range(n - p - 1)]
elif kind == "valley":
    p = n // 2
    a = [abs(i - p) * 2 + (1 if i > p else 0) for i in range(n)]
elif kind == "extreme":
    a = [10**6 - (i % 2) for i in range(n)]
    a = a[:-1] + [-10**6] if n > 1 else [-10**6]
elif kind == "lastpeak":
    a = [-10**6 + 7 * i for i in range(n)]
elif kind == "steps":
    a = [i * 10 + (15 if i % 3 == 1 else 0) for i in range(n)]
else:
    a = walk(n, -10**6, 10**6)
print(n)
print(*a)
