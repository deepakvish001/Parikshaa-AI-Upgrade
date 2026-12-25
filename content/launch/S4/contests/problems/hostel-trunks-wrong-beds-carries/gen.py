import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
beds = list(range(1, n + 1))
t = [0] * (n + 1)
def circle(group):
    for i, b in enumerate(group):
        t[b] = group[(i + 1) % len(group)]
def path(group):
    for i in range(len(group) - 1):
        t[group[i]] = group[i + 1]
rng.shuffle(beds)
if kind == "rand":
    k = rng.randint(0, n - 1)
    owners = rng.sample(range(1, n + 1), k)
    for b, o in zip(rng.sample(range(1, n + 1), k), owners):
        t[b] = o
elif kind in ("pairs", "triples"):
    s = 2 if kind == "pairs" else 3
    rest = beds[1:]
    for i in range(0, len(rest) - s + 1, s):
        circle(rest[i : i + s])
elif kind == "onecircle":
    if n > 2:
        circle(beds[1:])
elif kind == "onepath":
    path(beds)
elif kind == "mixed":
    i = 1
    while i < n:
        s = rng.randint(1, 4)
        group = beds[i : i + s]
        i += s
        if rng.random() < 0.5:
            circle(group)
        else:
            empty = beds[0]
            path(group)
elif kind == "paths":
    i = 0
    while i < n:
        s = rng.randint(2, 4)
        path(beds[i : i + s])
        i += s
elif kind == "home":
    for b in beds[1:]:
        t[b] = b
elif kind == "none":
    pass
elif kind == "sortedpath":
    for b in range(2, n + 1):
        t[b] = b - 1
elif kind == "shift":
    for b in range(1, n):
        t[b] = b % (n - 1) + 1
print(n)
print(*t[1:])
