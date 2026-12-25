import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, top, w = A[1], A[2], A[3], A[4]
t, x, y = arr(n, 1, top), arr(n, 1, w), arr(n, 1, w)
# a hidden tree to the desk makes sure that the desk can be reached
a = [rng.randint(0, i - 1) for i in range(1, n + 1)]
b = [rng.randint(0, n) for _ in range(n)]
if kind == "path":
    # station 1 is the far end of a line
    a = [i + 1 for i in range(1, n)] + [0]
    b = [max(1, i - 1) for i in range(1, n + 1)]
elif kind == "ring":
    a = [i + 1 for i in range(1, n)] + [1]
    b = [rng.randint(0, n) if rng.random() < 0.1 else i % n + 1 for i in range(1, n + 1)]
    b[rng.randint(0, n - 1)] = 0
elif kind == "deep":
    # only the last station leads to the desk
    a = [i + 1 for i in range(1, n)] + [0]
    b = [rng.randint(1, n) for _ in range(n)]
elif kind == "back":
    # every other outlet leads back to the start
    a = [i + 1 for i in range(1, n)] + [0]
    b = [1] * n
elif kind == "stay":
    a = [i + 1 for i in range(1, n)] + [0]
    b = list(range(1, n + 1))
elif kind == "lonely":
    # most stations are never visited
    a[0], b[0] = min(2, n), 0
    if n > 1:
        a[1], b[1] = 0, 1
elif kind == "twice":
    b = a[:]
elif kind == "equal":
    t, x, y = [top] * n, [1] * n, [1] * n
elif kind == "mixed":
    # numbers of the stations are shuffled, station 1 is far from the desk
    order = [1] + rng.sample(range(2, n + 1), n - 1)
    a, b = [0] * n, [0] * n
    for p, v in enumerate(order):
        a[v - 1] = order[p + 1] if p + 1 < n else 0
        b[v - 1] = order[rng.randint(max(0, p - 5), min(n - 1, p + 1))]
swap = [rng.random() < 0.5 for _ in range(n)]
print(n)
for i in range(n):
    if swap[i]:
        a[i], x[i], b[i], y[i] = b[i], y[i], a[i], x[i]
    print(t[i], a[i], x[i], b[i], y[i])
