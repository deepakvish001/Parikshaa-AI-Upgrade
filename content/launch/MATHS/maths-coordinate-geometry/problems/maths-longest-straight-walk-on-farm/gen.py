import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
dirs = [(1, 0), (0, 1), (-1, 0), (1, 1), (-1, -1), (2, -1), (1, -2)]
x, y = 0, 0
pts = [(x, y)]
if kind == "zig":
    for i in range(n - 1):
        x, y = (big, big) if i % 2 == 0 else (-big, -big + (i % 3))
        pts.append((x, y))
elif kind == "tail":
    for i in range(n - 1):
        if i < n // 3:
            x, y = x + 1, y + (i % 2)
        else:
            x, y = x + 3 * rng.randint(1, 5), y + 2 * 0
        pts.append((x, y))
elif kind == "near":
    x, y = -big, -big
    pts = [(x, y)]
    m = 10**6
    for i in range(n - 1):
        x, y = x + m + (i // 3 % 2), y + m - 1 + (i // 3 % 2)
        x = min(x, big)
        y = min(y, big)
        if (x, y) == pts[-1]:
            x, y = -big, -big
        pts.append((x, y))
else:
    pool = dirs[:2] if kind == "two" else dirs[:3] if kind == "back" else dirs
    d = rng.choice(pool)
    for i in range(n - 1):
        if rng.random() < (0.02 if kind == "long" else 0.5):
            d = rng.choice(pool)
        k = rng.randint(1, 3)
        x, y = x + d[0] * k, y + d[1] * k
        pts.append((x, y))
print(n)
for p in pts:
    print(*p)
