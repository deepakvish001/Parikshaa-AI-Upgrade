import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, w = A[1:5]
out = []
if kind == "chain":
    for i in range(1, min(n, m + 1)):
        out.append((i, min(n, i + w)))
elif kind == "blocks":
    d = 1
    while d <= n and len(out) < m:
        size = rng.randint(1, w)
        end = min(n, d + size - 1)
        count = end - d + 1 - (rng.randint(1, 3) == 1)
        for _ in range(count):
            a, b = sorted([rng.randint(d, end), rng.randint(d, end)])
            out.append((d, end) if rng.randint(1, 2) == 1 else (a, b))
        if rng.randint(1, 2) == 1:
            out.append((max(1, d - rng.randint(0, w)), min(n, end + rng.randint(0, w))))
        d = end + 1
    out = out[:m]
elif kind == "nested":
    for i in range(m):
        a = i % ((n + 1) // 2)
        out.append((1 + a, n - a))
elif kind == "same":
    a = max(1, n // 2 - w)
    out = [(a, min(n, a + w))] * m
else:
    for _ in range(m):
        a = rng.randint(1, n)
        out.append((a, min(n, a + rng.randint(0, w))))
if not out:
    out = [(1, n)]
rng.shuffle(out)
print(n, len(out))
for a, b in out:
    print(a, b)
