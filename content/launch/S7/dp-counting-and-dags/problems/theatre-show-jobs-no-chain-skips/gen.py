import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
label = list(range(1, n + 1))
rng.shuffle(label)
pairs = []
days = [rng.randint(1, 3 if kind == "tiny" else 10**4) for _ in range(n)]
if kind == "line":
    pairs = [(i, i + 1) for i in range(n - 1)]
elif kind == "braid":
    days = [5] * n
    for i in range(0, n - 1):
        if i % 3 == 0:
            pairs += [(i, i + 1), (i, i + 2)]
        elif i % 3 == 1:
            pairs.append((i, i + 2))
        else:
            pairs.append((i, i + 1))
    pairs = [(x, y) for x, y in pairs if y < n][:100000]
else:
    for _ in range(m if n > 1 else 0):
        x, y = rng.sample(range(n), 2)
        pairs.append((min(x, y), max(x, y)))
rng.shuffle(pairs)
out = [0] * n
for i in range(n):
    out[label[i] - 1] = days[i]
print(n, len(pairs))
print(*out)
for x, y in pairs:
    print(label[x], label[y])
