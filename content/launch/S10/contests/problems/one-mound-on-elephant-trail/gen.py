import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, v, kind = A[1], A[2], A[3]
if kind == "random":
    h = arr(n, 0, v)
elif kind == "equal":
    h = [rng.randint(0, v)] * n
elif kind == "rise":
    h = sorted(arr(n, 0, v))
elif kind == "fall":
    h = sorted(arr(n, 0, v), reverse=True)
elif kind == "zigzag":
    h = [(v - rng.randint(0, v // 10)) if i % 2 else rng.randint(0, v // 10) for i in range(n)]
elif kind == "extreme":
    h = [v if i % 2 else 0 for i in range(n)]
elif kind in ("pit", "firstlow", "lasthigh", "spike"):
    base = v // 2
    step = max(1, v // 50)
    h = [base + rng.randint(0, step) for _ in range(n)]
    if kind == "pit":
        h[rng.randrange(n)] = 0
        h[rng.randrange(n)] = min(v, base + base // 2)
    elif kind == "firstlow":
        h[0] = 0
        if n > 4:
            h[n // 2] = min(v, base + base // 2)
    elif kind == "lasthigh":
        h[-1] = v
        if n > 4:
            h[n // 2] = min(v, base + base // 2)
    else:
        h[rng.randrange(n)] = v
elif kind == "shelf":
    # one long climb in two steps: the biggest single step is not the best change
    big = v // 2
    h = [rng.randint(0, v // 100) for _ in range(n)]
    if n >= 6:
        h[1], h[2] = v, v
        j = n - 3
        h[j] = big + big // 2
else:  # walk
    h = [v // 2]
    for _ in range(n - 1):
        h.append(min(v, max(0, h[-1] + rng.randint(-2, 3))))
print(n)
print(*h)
