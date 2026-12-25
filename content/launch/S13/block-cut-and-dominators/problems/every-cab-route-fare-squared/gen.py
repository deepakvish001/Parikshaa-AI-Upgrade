import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# kind: the shape; big: the largest length
n, kind, big = A[1], A[2], A[3]
used, out = 1, []
while used < n:
    if kind in ("path", "chain", "longchain"):
        a = used
    elif kind in ("star", "hub"):
        a = 1
    elif kind == "deep":
        a = rng.randint(max(1, used - 4), used)
    else:
        a = rng.randint(1, used)
    if kind in ("path", "star", "tree"):
        k = 1
    elif kind == "ring":
        k = n - 1
    elif kind == "triangles":
        k = 2
    elif kind == "longchain":
        k = max(2, n // 6)
    else:
        k = rng.choice([1, 1, 2, 2, 3, 4, 5])
    k = min(k, n - used)
    prev = a
    for x in range(used + 1, used + k + 1):
        out.append((prev, x))
        prev = x
    if k > 1:
        out.append((prev, a))
    used += k
p = [0] + perm(n)
rng.shuffle(out)
print(n, len(out))
for a, b in out:
    if rng.random() < 0.5:
        a, b = b, a
    print(p[a], p[b], big if rng.random() < 0.3 else rng.randint(1, big))
