import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = A[0] >= 100
top = 10**9 if big else 9
pairs = []
h = [rng.randint(0, top) for _ in range(n)]
if kind == "tree" or kind == "path" or kind == "star":
    for i in range(2, n + 1):
        p = i - 1
        if kind == "star":
            p = 1
        if kind == "tree":
            p = rng.randint(1, i - 1)
        pairs.append((p, i))
elif kind == "core":
    k = min(n, 250 if big else 4)
    for i in range(2, n + 1):
        pairs.append((rng.randint(1, i - 1), i))
    for i in range(1, k + 1):
        for j in range(i + 1, k + 1):
            pairs.append((i, j))
    pairs = pairs[-30000:] if big else pairs
elif n > 1:
    count = 30000 if big else rng.randint(0, 2 * n)
    for _ in range(count):
        a = rng.randint(1, n)
        b = rng.randint(1, n - 1)
        if b >= a:
            b += 1
        pairs.append((a, b))
w = [rng.randint(1, top) for _ in pairs]
if kind == "nothing":
    h = [0] * n
elif kind == "equal":
    h = [top // 2] * n
    w = [top] * len(pairs)
elif kind == "heavy":
    h = [rng.randint(0, 3) for _ in range(n)]
    w = [top - rng.randint(0, 3) for _ in pairs]
    if big:
        pairs = [(1 + rng.randint(0, 5), 7 + rng.randint(0, 5)) for _ in pairs]
elif kind == "light":
    h = [rng.randint(0, top) for _ in range(n)]
    w = [rng.randint(1, 3) for _ in pairs]
print(n, len(pairs))
print(*h)
for (a, b), x in zip(pairs, w):
    print(a, b, x)
