import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]


def budget_for(n, a, b):
    room = [1]
    c = 0
    while room[c] < n:
        c += 1
        room.append(1 if c < max(a, b) else room[c - a] + room[c - b])
    return c


print(t)
for i in range(t):
    n = top if kind != "mixed" else rng.randint(1, top)
    a, b = rng.randint(1, 20), rng.randint(1, 20)
    if kind == "equal":
        b = a
    elif kind == "dearfalse":
        a, b = 1, rng.randint(15, 20)
    elif kind == "deartrue":
        a, b = rng.randint(15, 20), 1
    elif kind == "small":
        a, b = rng.randint(1, 3), rng.randint(1, 3)
    elif kind == "near":
        a, b = 19, 20
    x = rng.randint(1, n)
    if i % 3 == 1:
        x = n
    if i % 3 == 2:
        x = 1
    if kind == "last":
        x = n
    if kind == "first":
        x = 1
    print(n, a, b, budget_for(n, a, b), x)
