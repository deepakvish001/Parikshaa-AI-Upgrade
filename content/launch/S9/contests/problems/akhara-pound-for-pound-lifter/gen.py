import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
lift, weight = [], []
if kind == "small":
    lift, weight = arr(n, 1, 6), arr(n, 1, 6)
elif kind == "multiple":
    for _ in range(n):
        m = rng.randint(1, 1000)
        lift.append(3 * m)
        weight.append(2 * m)
    lift[rng.randrange(n)] = 1
elif kind == "close":
    base = 10**9 - 3 * n - 5
    for _ in range(n):
        w = base + rng.randint(1, 3 * n)
        lift.append(w - 1)
        weight.append(w)
elif kind == "above":
    base = 10**9 - 3 * n - 5
    for _ in range(n):
        w = base + rng.randint(1, 3 * n)
        lift.append(w + 1)
        weight.append(w)
else:
    lift, weight = arr(n, 1, 10**9), arr(n, 1, 10**9)
print(n)
print(*lift)
print(*weight)
