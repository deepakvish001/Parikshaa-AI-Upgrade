import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, k = A[2], A[3], A[4]
s = set()
if kind == "path":
    for i in range(1, n + 1):
        if i <= m:
            s.add((i, i))
        if i + 1 <= m:
            s.add((i, i + 1))
elif kind == "backpath":
    for i in range(1, n + 1):
        if i <= m:
            s.add((i, i))
        if 1 < i <= m + 1:
            s.add((i, i - 1))
elif kind == "star":
    for i in range(1, n + 1):
        s.add((i, 1))
    for j in range(2, m + 1):
        s.add((1, j))
elif kind == "blocks":
    for _ in range(k * 3):
        t = rng.randrange(max(1, min(n, m) // 4))
        x, y = t * 4 + rng.randint(1, 3), t * 4 + rng.randint(1, 3)
        if x <= n and y <= m and len(s) < k:
            s.add((x, y))
elif kind == "perfect":
    p = list(range(1, min(n, m) + 1))
    rng.shuffle(p)
    s = {(i + 1, p[i]) for i in range(len(p))}
    while len(s) < min(k, n * m):
        s.add((rng.randint(1, n), rng.randint(1, m)))
else:
    while len(s) < min(k, n * m):
        s.add((rng.randint(1, n), rng.randint(1, m)))
s = sorted(s)[: 6000]
rng.shuffle(s)
print(n, m, len(s))
for x, y in s:
    print(x, y)
