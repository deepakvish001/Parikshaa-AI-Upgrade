import random
import sys

# Args: seed n kind m. kind: tiny, rand (random links), ladder (every score is m, very many plans),
# allneg (every score below zero), line (one long chain of top scores, deep).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
label = list(range(1, n + 1))
rng.shuffle(label)
pairs = set()
if kind == "ladder":
    for i in range(0, n - 2, 2):
        for x in (i, i + 1):
            for y in (i + 2, i + 3):
                if y < n:
                    pairs.add((x, y))
    pairs = set(sorted(pairs)[:100000])
    score = [m] * n
elif kind == "line":
    pairs = {(i, i + 1) for i in range(n - 1)}
    score = [10**4] * n
else:
    for _ in range(m if n > 1 else 0):
        x, y = rng.sample(range(n), 2)
        pairs.add((min(x, y), max(x, y)))
    top = 2 if kind == "tiny" else (9 if n < 50 else 10**4)
    if kind == "allneg":
        score = [-rng.randint(1, 3) for _ in range(n)]
    else:
        score = [rng.randint(-top, top) for _ in range(n)]
pairs = sorted(pairs)
rng.shuffle(pairs)
out = [0] * n
for i in range(n):
    out[label[i] - 1] = score[i]
print(n, len(pairs))
print(*out)
for x, y in pairs:
    print(label[x], label[y])
