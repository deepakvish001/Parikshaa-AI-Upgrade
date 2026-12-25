import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, mode = A[1], A[2]
top = 10000 if n > 1000 else 9
label = perm(n)
pairs = []
if mode == "chain":
    pairs = [(i, i + 1) for i in range(n - 1, 0, -1)]
    label = list(range(1, n + 1))
elif n > 1 and mode != "free":
    m = rng.randint(1, min(100000, 2 * n))
    for _ in range(m):
        x, y = sorted(rng.sample(range(1, n + 1), 2))
        pairs.append((x, y))
    if mode == "loop":
        x, y = pairs[0]
        pairs = pairs[:99999] + [(y, x)]
print(n, len(pairs))
print(*arr(n, 1, top))
for x, y in pairs:
    print(label[x - 1], label[y - 1])
