import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, kind, size = A[1], A[2], A[3], A[4]
lines = []
if kind == "long":
    p = list(range(2, n))
    rng.shuffle(p)
    lines = [[1] + p + [n]]
elif kind == "chain":
    p = list(range(2, n))
    rng.shuffle(p)
    p = [1] + p + [n]
    lines = [p[i : i + size] for i in range(0, n - 1, size - 1)]
    rng.shuffle(lines)
else:
    total = 0
    for _ in range(L):
        c = rng.randint(2, max(2, min(size, n)))
        if n < 2 or total + c > 60000:
            break
        total += c
        lines.append(rng.sample(range(1, n + 1), c))
print(n, len(lines))
for line in lines:
    print(len(line), *line)
