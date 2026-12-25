import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
name = perm(n)
if kind == "asis":
    name = list(range(1, n + 1))
    kind = "peel"
pairs = set()
def add(a, b):
    if a != b and len(pairs) < m:
        pairs.add((name[a - 1], name[b - 1]))
if kind == "random":
    m = min(m, n * (n - 1))
    while len(pairs) < m:
        add(rng.randint(1, n), rng.randint(1, n))
elif kind == "chain":
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            add(j, i)
elif kind == "blocks":
    group, g = [0] * (n + 1), 0
    for i in range(1, n + 1):
        if rng.random() < 0.35:
            g += 1
        group[i] = g
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if group[j] > group[i]:
                add(j, i)
elif kind == "peel":
    i = 1
    while len(pairs) < m and i < n:
        for j in range(i + 1, n + 1):
            add(j, i)
        i += 1
elif kind == "sinks":
    i = n
    while len(pairs) < m and i > 1:
        for j in range(1, i):
            add(i, j)
        i -= 1
elif kind == "bothends":
    for j in range(2, n + 1):
        add(j, 1)
    for j in range(1, n):
        add(n, j)
elif kind == "ring":
    for i in range(1, n + 1):
        add(i, i % n + 1)
        add(i, (i + 1) % n + 1)
elif kind == "twotops":
    for i in range(3, n + 1):
        add(i, 1)
        add(i, 2)
    add(1, 2)
    add(2, 1)
elif kind == "hub":
    for j in range(2, n // 2 + 1):
        add(1, j)
    for j in range(n // 2 + 1, n + 1):
        add(j, 1)
    while len(pairs) < m:
        add(rng.randint(1, n), rng.randint(1, n))
lines = list(pairs)
lines.sort()
rng.shuffle(lines)
print(n, len(lines))
for u, v in lines:
    print(u, v)
