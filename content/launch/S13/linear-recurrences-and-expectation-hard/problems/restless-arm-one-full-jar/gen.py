import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, m, n, top = A[1], A[2], A[3], A[4]
w = arr(m, 1, top)
b = [0] * m
if kind == "same":
    w = [rng.randint(1, top)] * m
elif kind == "wide":
    # one very wide jar, which is empty at the start
    w = [1] * m
    w[0] = top
if kind == "two":
    for _ in range(n):
        b[rng.randint(0, min(1, m - 1))] += 1
elif kind == "almost":
    # one bead is missing
    j = rng.randint(0, m - 1)
    b[j] = n - 1
    b[(j + 1) % m] += 1
elif kind == "spread":
    for i in range(n):
        b[i % m] += 1
elif kind == "done":
    b[rng.randint(0, m - 1)] = n
elif kind == "wide":
    for _ in range(n):
        b[rng.randint(min(1, m - 1), m - 1)] += 1
else:
    for _ in range(n):
        b[rng.randint(0, m - 1)] += 1
print(m, n)
print(*w)
print(*b)
