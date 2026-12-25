import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# kind: how the stretches look; w: a width
n, kind, w = A[1], A[2], A[3]
print(n)
base = 0  # the last point that every later signal depends on
for i in range(1, n + 1):
    if kind == "any":
        l = rng.randint(0, i - 1)
        r = rng.randint(l, i - 1)
    elif kind == "one":
        l = r = rng.randint(max(0, i - w), i - 1)
    elif kind == "line":
        l = r = i - 1
    elif kind == "near":
        r = rng.randint(max(0, i - w), i - 1)
        l = rng.randint(max(0, r - w), r)
    elif kind == "touch":
        r = i - 1
        l = rng.randint(max(0, r - w), r)
    elif kind == "wide":
        l, r = min(1, i - 1), i - 1
    elif kind == "neck":
        if i % (w + 1) == 1 and i > 1:
            l = r = base = rng.randint(base, i - 1) if w > 2 else i - 1
        else:
            r = rng.randint(base, i - 1)
            l = rng.randint(base, r)
            if rng.random() < 0.5:
                l = r
    elif kind == "neckwide":
        # a line first, then stretches that start deep in the line and are as wide as they can be
        half = n // 2
        l, r = (i - 1, i - 1) if i <= half else (half - rng.randint(0, w), i - 1)
        l = max(0, l)
    else:
        # two: two long lines that take turns, and now and then a short stretch
        l = r = max(0, i - 2)
        if rng.random() < 1 / w:
            l = max(0, r - rng.randint(1, 3))
    print(l, r)
