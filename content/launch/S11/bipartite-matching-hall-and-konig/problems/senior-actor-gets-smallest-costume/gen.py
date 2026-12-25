import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, k = A[2], A[3], A[4]
s = set()
if kind == "chain":
    for i in range(1, n + 1):
        for c in (i, i + 1):
            if c <= m:
                s.add((i, c))
elif kind == "revchain":
    for i in range(1, n + 1):
        for c in (m - i, m - i + 1):
            if 1 <= c <= m:
                s.add((i, c))
elif kind == "nested":
    w = 2
    while len(s) < k:
        for i in range(1, n + 1):
            c = rng.randint(1, min(m, i + w))
            if len(s) < k:
                s.add((i, c))
        w += 1
        if w > 30:
            break
elif kind == "tail":
    for i in range(1, n):
        for c in (n - i, n - i + 1):
            if 1 <= c <= m:
                s.add((i, c))
    s.add((n, 1))
    s.add((n, min(m, n)))
elif kind == "few":
    hot = min(m, max(1, n // 2))
    while len(s) < min(k, n * hot):
        s.add((rng.randint(1, n), rng.randint(1, hot)))
else:
    while len(s) < min(k, n * m):
        s.add((rng.randint(1, n), rng.randint(1, m)))
s = sorted(s)[: 5000]
rng.shuffle(s)
print(n, m, len(s))
for x, c in s:
    print(x, c)
