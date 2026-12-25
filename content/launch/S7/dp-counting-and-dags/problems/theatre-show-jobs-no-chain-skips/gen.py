import random
import sys

# Args: seed n kind m. kind: tiny, big (random rules), line, braid (two equal ways),
# cover (one long job beside three short ones), twins (two separate equal lines, answer empty),
# skip (a line plus rules that jump one job, which change nothing).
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
elif kind == "cover":
    days = [1] * n
    i = 0
    while i + 5 < n:
        days[i : i + 5] = [5, 10, 1, 1, 8]
        pairs += [(i, i + 1), (i + 1, i + 5), (i, i + 2), (i + 2, i + 3), (i + 3, i + 4), (i + 4, i + 5)]
        i += 5
    pairs += [(j, j + 1) for j in range(i, n - 1)]
elif kind == "twins":
    days = [7] * n
    pairs = [(i, i + 2) for i in range(n - 2)]
elif kind == "skip":
    pairs = [(i, i + 1) for i in range(n - 1)] + [(i, i + 2) for i in range(n - 2)]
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
