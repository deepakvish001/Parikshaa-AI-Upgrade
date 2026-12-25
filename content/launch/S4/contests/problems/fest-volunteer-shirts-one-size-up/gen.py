import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, top, kind = A[1], A[2], A[3]
if kind == "rand":
    a, b = arr(k, 0, top), arr(k, 0, top)
elif kind == "short":
    a = arr(k, top // 2, top)
    b = arr(k, 0, top // 2 + 1)
elif kind == "plenty":
    a = arr(k, 0, top // 2)
    b = arr(k, top // 2, top)
elif kind == "shift":
    a = arr(k, 0, top)
    b = [0] + a[:-1]
elif kind == "bait":
    a = [top] * k
    b = [0] + [top] * (k - 1)
elif kind == "full":
    a, b = [top] * k, [top] * k
elif kind == "far":
    a = [0] * k
    b = [0] * k
    a[0] = top
    b[-1] = top
elif kind == "sparse":
    a = [rng.choice([0, 0, rng.randint(1, top)]) for _ in range(k)]
    b = [rng.choice([0, 0, rng.randint(1, top)]) for _ in range(k)]
elif kind == "none":
    a, b = arr(k, 1, top), [0] * k
else:
    a = [top if i % 2 == 0 else 0 for i in range(k)]
    b = [top if i % 2 == 1 else 0 for i in range(k)]
print(k)
print(*a)
print(*b)
