import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "equal":
    a = [top] * n
elif kind == "two":
    a = [rng.choice([1, top]) for _ in range(n)]
elif kind == "sorted":
    a = sorted(arr(n, 1, top))
elif kind == "spike":
    a = arr(n, 1, 3)
    a[rng.randrange(n)] = top
else:
    a = arr(n, 1, top)
s = sum(a)
mode = A[4]
if mode == "narrow":
    p = rng.randint(1, max(1, 2 * s // n))
    q = p
elif mode == "wide":
    p = 1
    q = rng.randint(max(1, s // 3), s)
elif mode == "half":
    p = max(1, s // 5)
    q = max(p, s // 2)
elif mode == "none":
    p = min(2 * 10**12, s + 1)
    q = p
elif mode == "big":
    p = max(1, s // 2)
    q = max(p, s - s // 8)
else:
    p = rng.randint(1, max(1, 3 * s // n))
    q = p + rng.randint(0, max(1, 4 * s // n))
print(n, p, q)
print(*a)
