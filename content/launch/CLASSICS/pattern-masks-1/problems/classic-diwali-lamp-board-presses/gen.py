import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, r, c = A[1], A[2], A[3]
n = r * c
flips = []
for cell in range(n):
    y, x = divmod(cell, c)
    f = 0
    for a, b in ((y, x), (y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
        if 0 <= a < r and 0 <= b < c:
            f |= 1 << (a * c + b)
    flips.append(f)
effect = [0]
for f in flips:
    effect += [e ^ f for e in effect]
reach = {}
for s, e in enumerate(effect):
    k = bin(s).count("1")
    if e not in reach or k < reach[e]:
        reach[e] = k
if kind == "all":
    board = (1 << n) - 1
elif kind == "sparse":
    board = 0
    for i in rng.sample(range(n), min(n, rng.randint(1, 2))):
        board |= 1 << i
elif kind == "solvable":
    board = effect[rng.randrange(1 << n)]
elif kind == "deep":
    top = max(reach.values())
    board = rng.choice(sorted(e for e, k in reach.items() if k >= max(0, top - 1)))
elif kind == "unsolvable":
    bad = [b for b in (rng.randrange(1 << n) for _ in range(300)) if b not in reach]
    board = bad[0] if bad else rng.randrange(1 << n)
else:
    board = rng.randrange(1 << n)
print(r, c)
for y in range(r):
    print("".join("1" if board >> (y * c + x) & 1 else "0" for x in range(c)))
