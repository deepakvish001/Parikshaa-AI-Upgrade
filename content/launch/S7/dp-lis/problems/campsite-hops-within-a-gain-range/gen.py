import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top lo hi kind. kind: up, any, exact, lowtail, nearest, restart, dups.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, lo, hi, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "exact":  # every rise is exactly lo or hi, with near misses between
    print(n, lo, hi)
    a, x = [], 1
    for _ in range(n):
        r = rng.random()
        if r < 0.5:
            x += rng.choice([lo, hi])
            a.append(x)
        else:
            a.append(max(1, x + rng.choice([lo - 1, hi + 1])))
    print(*a)
elif kind == "lowtail":  # a smaller last height is not always the better chain end
    print(n, lo, hi)
    a, x = [], 10
    while len(a) < n:
        a += [x, x + hi, x + lo, x + 2 * hi]
        x += 2 * hi
    print(*a[:n])
elif kind == "nearest":  # the highest allowed halt before has the shorter chain
    print(n, lo, hi)
    a, x = [], 10
    while len(a) < n:
        a += [x, x + lo, x + 2 * lo, x + hi, x + hi + 2 * lo]
        x += hi + 2 * lo
    print(*a[:n])
elif kind == "restart":  # a high run first, the long run starts again far below
    print(n, lo, hi)
    k = n // 4
    a = [900000000 + i * lo for i in range(k)]
    a += [1 + i * lo for i in range(n - k)]
    print(*a)
elif kind == "dups":  # each height comes many times: a rise of 0 is never allowed
    print(n, lo, hi)
    s = rng.randint(3, 20)
    print(*[i // s + 1 for i in range(n)])
else:
    print(n, lo, hi)
    if kind == "up":
        print(*range(1, n + 1))
    else:
        print(*arr(n, 1, top))
