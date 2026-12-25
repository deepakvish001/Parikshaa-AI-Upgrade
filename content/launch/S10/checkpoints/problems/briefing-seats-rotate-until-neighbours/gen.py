import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def build(cycles, order):
    p = [0] * (n + 1)
    at = 0
    for size in cycles:
        part = order[at:at + size]
        for i in range(size):
            p[part[i]] = part[(i + 1) % size]
        at += size
    return p
seats = list(range(1, n + 1))
if kind == "random":
    q = seats[:]
    rng.shuffle(q)
    p = [0] + q
    a, b = rng.sample(seats, 2)
elif kind == "two":
    order = seats[:]
    rng.shuffle(order)
    cut = rng.randint(1, n - 1)
    p = build([cut, n - cut], order)
    a, b = order[0], order[cut]
elif kind == "one":
    order = seats[:]
    rng.shuffle(order)
    p = build([n], order)
    a, b = rng.sample(seats, 2)
elif kind == "shared":
    g = rng.randint(2, 4)
    x = g * rng.randint(1, max(1, n // (2 * g)))
    y = g * rng.randint(1, max(1, (n - x) // g))
    y = min(y, n - x)
    order = seats[:]
    rng.shuffle(order)
    rest = n - x - y
    p = build([x, y] + ([rest] if rest else []), order)
    a, b = order[0], order[x]
elif kind in ("far", "farrandom"):
    x = n // 2
    y = n - x
    if y == x:
        y -= 1
    left = list(range(1, x + 1))
    right = list(range(x + 1, x + y + 1))
    if kind == "farrandom":
        rng.shuffle(left)
        rng.shuffle(right)
    order = left + right + list(range(x + y + 1, n + 1))
    rest = n - x - y
    p = build([x, y] + ([1] * rest), order)
    if kind == "far":
        a, b = 1, x + 1 + (y // 2 + 1) % y
    else:
        a, b = left[0], right[0]
elif kind == "never":
    x = n // 2
    order = list(range(1, n + 1, 2)) + list(range(2, n + 1, 2))
    order = [s for s in range(1, n + 1) if (s - 1) % 4 < 2] + [s for s in range(1, n + 1) if (s - 1) % 4 >= 2]
    first = [s for s in range(1, n + 1) if s % 4 == 1]
    second = [s for s in range(1, n + 1) if s % 4 == 3]
    others = [s for s in range(1, n + 1) if s % 2 == 0]
    order = first + second + others
    p = build([len(first), len(second)] + [1] * len(others), order)
    a, b = first[0], second[0]
else:
    order = seats[:]
    rng.shuffle(order)
    p = build([1] * n, order)
    a, b = rng.sample(seats, 2)
print(n, a, b)
print(*p[1:])
