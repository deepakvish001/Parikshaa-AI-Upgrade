import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, p, kind = A[1], A[2], A[3]
label = perm(n)
label = [v - 1 for v in label]
up = [-1] * n
for j in range(n):
    if kind == "flat" or j == 0:
        q = -1
    elif kind == "chain":
        q = j - 1
    elif kind == "back":
        q = j - 1
    elif kind == "two":
        q = j - 2
    elif kind == "star":
        q = 0
    elif kind == "binary":
        q = (j - 1) // 2
    else:
        q = -1 if rng.randint(1, 5) == 1 else rng.randrange(j)
    up[j] = q
if kind == "back":
    label = list(range(n - 1, -1, -1))
if kind == "two" and n > 1:
    up[1] = -1
parent = [-1] * n
for j in range(n):
    if up[j] >= 0:
        parent[label[j]] = label[up[j]]
print(n, p)
print(*parent)
hi = 1000000 if kind != "zero" else 0
print(*[rng.randint(0, hi) for _ in range(n)])
