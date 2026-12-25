import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, d, kind = A[1], A[2], A[3]
left = list(range(1, n + 1))
pairs = []
for k in range(d):
    if kind == "same":
        right = left[:]
    elif kind == "shift":
        right = [(i + k) % n + 1 for i in range(n)]
    elif kind == "two":
        right = [(i + k % 2) % n + 1 for i in range(n)]
    else:
        right = perm(n)
    pairs += list(zip(left, right))
if kind != "ordered":
    rng.shuffle(pairs)
if kind == "rename":
    p = perm(n)
    pairs = [(a, p[c - 1]) for a, c in pairs]
print(n, d)
for a, c in pairs:
    print(a, c)
