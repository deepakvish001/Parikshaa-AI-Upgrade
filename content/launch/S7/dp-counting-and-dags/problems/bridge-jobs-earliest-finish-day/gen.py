import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
label = list(range(1, n + 1))
rng.shuffle(label)
if kind == "back":
    label = list(range(n, 0, -1))
pairs = []
if kind in ("back", "chain"):
    pairs = [(i, i + 1) for i in range(n - 1)]
    if kind == "back":
        pairs.reverse()
else:
    for _ in range(m if n > 1 else 0):
        x, y = rng.sample(range(n), 2)
        pairs.append((min(x, y), max(x, y)))
print(n, len(pairs))
print(*[rng.randint(1, 10**4 if n > 50 else 9) for _ in range(n)])
for x, y in pairs:
    print(label[x], label[y])
