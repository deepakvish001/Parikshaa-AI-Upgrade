import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
k = min(k, n)
if kind == "front":
    pos = list(range(1, k + 1))
elif kind == "back":
    pos = list(range(n - k + 1, n + 1))
elif kind == "even":
    gap = n // k
    pos = [gap * (i + 1) for i in range(k)]
elif kind == "blockstart":
    size = 1
    while k * size * 2 <= n:
        size *= 2
    pos = [min(n, i * size + 1) for i in range(k)]
    pos = sorted(set(pos))
    while len(pos) < k:
        pos = sorted(set(pos + [rng.randint(1, n)]))
elif kind == "clusters":
    pos = set()
    while len(pos) < k:
        start = rng.randint(1, n)
        for x in range(start, min(n, start + rng.randint(1, 8)) + 1):
            if len(pos) < k:
                pos.add(x)
    pos = sorted(pos)
elif kind == "pairs":
    pos = set()
    while len(pos) < k:
        x = rng.randint(1, max(1, n - 1))
        pos.add(x)
        if len(pos) < k:
            pos.add(min(n, x + 1))
    pos = sorted(pos)
else:
    pos = sorted(rng.sample(range(1, n + 1), k))
print(n, k)
print(*pos)
