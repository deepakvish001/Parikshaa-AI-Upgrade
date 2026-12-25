import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "noise":
    a = [rng.randint(1, 8) for _ in range(n)]
    b = [rng.randint(1, 8) for _ in range(n)]
elif kind == "trap":
    a, b = [], []
    for i in range(n):
        low, high = 2 * i + 1, 2 * i + 6
        if i:
            low, high = high, low
        a.append(low)
        b.append(high)
else:
    step = 2 if kind == "tight" else 5
    low, high = rng.randint(1, 5), rng.randint(1, 5)
    a, b = [], []
    for i in range(n):
        if i:
            low += rng.randint(1, step)
            high += rng.randint(1, step)
        if kind == "same":
            high = low
        a.append(low)
        b.append(high)
    if kind == "blocks":
        low = 1
        a, b = [], []
        while len(a) < n:
            size = min(rng.randint(2, 9), n - len(a))
            flipped = [rng.random() < 0.7 for _ in range(size)]
            if rng.random() < 0.5:
                flipped = [not f for f in flipped]
            for f in flipped:
                pair = (low, low + 5)
                a.append(pair[1] if f else pair[0])
                b.append(pair[0] if f else pair[1])
                low += 2
            low += 10
    else:
        for i in range(n):
            if rng.random() < 0.5:
                a[i], b[i] = b[i], a[i]
    if kind == "broken":
        at = rng.randint(n // 2, n - 1)
        a[at] = b[at] = 1
    if kind == "twin" and n > 1:
        at = rng.randint(1, n - 1)
        a[at] = a[at - 1]
print(n)
print(*a)
print(*b)
