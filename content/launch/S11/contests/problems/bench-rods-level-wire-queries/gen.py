import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
if kind == "random":
    h = [rng.randint(1, 10**6) for _ in range(n)]
elif kind == "few":
    h = [rng.randint(1, 3) for _ in range(n)]
elif kind == "flat":
    h = [5] * n
elif kind == "up":
    h = list(range(1, n + 1))
elif kind == "valley":
    half = [n - i for i in range((n + 1) // 2)]
    h = half + half[: n // 2][::-1]
elif kind == "hill":
    h = [min(i, n - 1 - i) + 1 for i in range(n)]
elif kind == "walls":
    h = [rng.randint(1, 4) for _ in range(n)]
    h[0] = h[-1] = 100
print(n, q)
print(*h)
from bisect import bisect_left
from itertools import accumulate
size = 1
while size < n:
    size *= 2
keys = [[] for _ in range(2 * size)]
s = []
for j in range(n):
    row = keys[size + j]
    while s and h[s[-1]] < h[j]:
        row.append(s.pop())
    if s:
        row.append(s[-1])
        if h[s[-1]] == h[j]:
            s.pop()
    keys[size + j] = [(i << 20) | (j - i) for i in row[::-1]]
    s.append(j)
sums = [None] * (2 * size)
for v in range(2 * size - 1, 0, -1):
    if v < size:
        keys[v] = sorted(keys[2 * v] + keys[2 * v + 1])
    sums[v] = list(accumulate((k & 1048575 for k in keys[v]), initial=0))
last = 0
for k in range(q):
    if rng.random() < 0.7:
        l = rng.randrange(1 + n // 20)
        r = n - 1 - rng.randrange(1 + n // 20)
    else:
        l, r = rng.randrange(n), rng.randrange(n)
    x = (l - last) % n
    y = (r - last) % n
    if rng.random() < 0.5:
        x, y = y, x
    print(x, y)
    low = min(l, r) << 20
    a, b = min(l, r) + size, max(l, r) + size + 1
    last = 0
    while a < b:
        picked = []
        if a & 1:
            picked.append(a)
            a += 1
        if b & 1:
            b -= 1
            picked.append(b)
        for v in picked:
            last += sums[v][-1] - sums[v][bisect_left(keys[v], low)]
        a >>= 1
        b >>= 1
