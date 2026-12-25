import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
ids = perm(n)
if kind in ("one", "front", "deep"):
    sizes = [n]
elif kind == "two":
    a = rng.randint(1, max(1, n - 1))
    sizes = [a, n - a] if n > a else [n]
elif kind == "alone":
    sizes = [1] * n
else:
    sizes = []
    left = n
    while left:
        s = rng.randint(1, max(1, min(left, n // 2 + 1)))
        sizes.append(s)
        left -= s
if kind == "deep":
    ids = list(range(n, 0, -1))
ahead = [0] * (n + 1)
lines = []
at = 0
for s in sizes:
    line = ids[at:at + s]
    at += s
    lines.append(line)
    for i in range(1, s):
        ahead[line[i]] = line[i - 1]
line = max(lines, key=len) if kind in ("one", "front", "deep") else rng.choice(lines)
L = len(line)
if kind == "front":
    x, k = line[0], L
elif kind == "deep":
    x, k = line[0], n
elif kind == "over" and L < n:
    x, k = rng.choice(line), rng.randint(L + 1, n)
else:
    x, k = rng.choice(line), rng.randint(1, L)
print(n, x, k)
print(*ahead[1:])
