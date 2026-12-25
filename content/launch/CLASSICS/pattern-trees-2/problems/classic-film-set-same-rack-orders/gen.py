import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "sorted":
    order = list(range(1, n + 1))
elif kind == "reversed":
    order = list(range(n, 0, -1))
elif kind == "zigzag":
    order = []
    lo, hi = 1, n
    while lo <= hi:
        order.append(lo)
        if lo < hi:
            order.append(hi)
        lo, hi = lo + 1, hi - 1
elif kind == "random":
    order = perm(n)
elif kind == "balanced":
    order = []
    queue = [(1, n)]
    for lo, hi in queue:
        if lo <= hi:
            mid = (lo + hi) // 2
            order.append(mid)
            queue.append((lo, mid - 1))
            queue.append((mid + 1, hi))
elif kind == "twochains":
    mid = rng.randint(max(1, n // 3), max(1, 2 * n // 3))
    low = list(range(mid - 1, 0, -1))
    high = list(range(mid + 1, n + 1))
    order = [mid]
    while low or high:
        side = low if low and (not high or rng.random() < 0.5) else high
        order.append(side.pop(0))
else:
    order = list(range(1, n + 1))
    for i in range(0, n - 1, 3):
        order[i], order[i + 1] = order[i + 1], order[i]
print(n)
print(*order)
