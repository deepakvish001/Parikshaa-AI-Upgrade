# Args: seed n top kind(up|ok|any|spike|tie|over|nohut)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]

if kind in ("spike", "tie", "over", "nohut"):
    if kind == "spike":  # one tall post early, then a long climb below it
        a = [1, n + 5] + list(range(2, n - 1)) + [n + 6]
    elif kind == "tie":  # many posts per level, falling inside a level
        m = 50
        a = [(i // m) * m + (m - i % m) + 1 for i in range(n)]
        a[0], a[-1] = 1, max(a) + 1
    elif kind == "over":  # long climbs at and above the hut height
        a = [1] + [top + rng.randint(0, 1) * i for i in range(1, n - 1)] + [top]
        for i in range(1, n - 1, 3):
            a[i] = 2 + i % (top - 3)
    else:  # base is not lower than the hut
        a = [top] + list(range(1, n - 1)) + [top]
    print(n)
    print(*a[:n])
    sys.exit()
print(n)
if kind == "up":
    print(*range(1, n + 1))
else:
    a = arr(n, 1, top)
    if kind == "ok":
        a[0] = 1
        a[-1] = top + 1
    print(*a)
