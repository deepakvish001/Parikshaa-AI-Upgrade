import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, step, top, kind = A[1], A[2], A[3], A[4]
a = arr(n, 0, top)
v = arr(n, 0, top)
if kind == "up":
    a.sort()
elif kind == "down":
    a.sort(reverse=True)
elif kind == "equal":
    a = [top // 2] * n
elif kind == "far":
    v = [rng.choice([0, top]) for _ in range(n)]
elif kind == "alt":
    a = [top if i % 2 else 0 for i in range(n)]
elif kind == "same":
    v = a[:]
elif kind == "stair":
    x = 0
    a = []
    for _ in range(n):
        a.append(min(top, max(0, x + rng.randint(-2, 2))))
        x = min(top, x + rng.randint(0, step))
elif kind == "hills":
    size = max(2, n // 5)
    a = [rng.randint(top // 2, top) if i // size % 2 == 0 else rng.randint(0, top // 2) for i in range(n)]
    v = [top - x for x in a]
print(n, step)
print(*a)
print(*v)
