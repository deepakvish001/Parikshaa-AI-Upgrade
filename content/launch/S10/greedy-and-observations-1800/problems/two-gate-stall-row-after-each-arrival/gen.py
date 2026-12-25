import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = A[0] >= 100
top = 100 if big else 9
print(n)
for i in range(n):
    w = rng.randint(1, top)
    a = rng.randint(0, top)
    b = rng.randint(0, top)
    if kind == "narrow":
        w = 1
    elif kind == "leftonly":
        b = 0
    elif kind == "rightonly":
        a = 0
    elif kind == "balanced":
        b = a
    elif kind == "maxed":
        w, a, b = top, top, top
    elif kind == "samekey":
        k = rng.randint(1, top // 3)
        w, a, b = k, 2 * k, k
    elif kind == "rising":
        w = 1
        a = min(top, i * (top + 1) // n)
        b = 0
    elif kind == "falling":
        w = 1
        a = max(0, top - i * (top + 1) // n)
        b = 0
    elif kind == "extreme":
        w = rng.choice([1, top])
        a, b = rng.choice([(0, top), (top, 0), (top, top), (0, 0)])
    elif kind == "heavywide":
        w = rng.randint(top // 2 + 1, top)
        a = rng.randint(top // 2, top)
        b = top - rng.randint(0, top // 4)
    print(w, a, b)
