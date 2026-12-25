import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, wide, kind = A[1], A[2], A[3], A[4]
a = arr(n, 0, top)
g = arr(n, 0, wide)
if kind == "tight":
    g = [0] * n
    g[rng.randrange(n)] = wide
elif kind == "same":
    g = [wide] * n
elif kind == "zero":
    g = [0] * n
elif kind == "up":
    a.sort()
elif kind == "down":
    a.sort(reverse=True)
elif kind == "alt":
    a = [top if i % 2 else 0 for i in range(n)]
elif kind == "first":
    a = [rng.randint(0, top // 4) for _ in range(n)]
    a[0] = top
elif kind == "low":
    a = [rng.randint(top - top // 4, top) for _ in range(n)]
    a[0] = 0
elif kind == "hill":
    a = [top * min(i, n - i) * 2 // n for i in range(n)]
    g = [rng.randint(0, wide) if rng.random() < 0.3 else 0 for _ in range(n)]
elif kind == "two":
    a = [rng.choice([0, top]) for _ in range(n)]
    g = [rng.choice([0, wide]) for _ in range(n)]
elif kind == "door":
    g = [wide] * n
    g[n - 1] = 0
    a = [top * i // (n - 1) for i in range(n)]
print(n)
print(*a)
print(*g)
