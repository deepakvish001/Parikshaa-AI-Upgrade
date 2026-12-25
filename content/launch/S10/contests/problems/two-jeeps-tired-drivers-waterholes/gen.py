import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, top, kind = A[1], A[2], A[3], A[4]
s, t = rng.randint(0, top), rng.randint(0, top)
if kind == "any":
    a = arr(n, 0, top)
elif kind == "two":
    a = [rng.choice([0, top]) for _ in range(n)]
elif kind == "swing":
    a = [(0 if i % 2 == 0 else top) if rng.random() < 0.9 else rng.randint(0, top) for i in range(n)]
    s, t = 0, top
elif kind == "far":
    a = [0 if i % 2 == 0 else top for i in range(n)]
    s, t = 0, 0
elif kind == "same":
    a = [top // 2] * n
    s, t = top, 0
elif kind == "rise":
    a = sorted(arr(n, 0, top))
elif kind == "groups":
    a = []
    while len(a) < n:
        centre = rng.choice([0, top // 2, top])
        for _ in range(rng.randint(1, 2 * d + 2)):
            a.append(min(top, max(0, centre + rng.randint(-2, 2))))
    a = a[:n]
else:
    a = []
    x = top // 2
    for _ in range(n):
        x = min(top, max(0, x + rng.randint(-top // 50 - 1, top // 50 + 1)))
        a.append(x)
print(n, d, s, t)
print(*a)
