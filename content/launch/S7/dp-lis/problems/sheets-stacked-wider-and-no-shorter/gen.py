# Args: seed n top kind(up|any|twins|onewidth|level|tallfirst)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]

if kind in ("twins", "onewidth", "level", "tallfirst"):
    if kind == "twins":  # every board appears several times
        b = [(i // 4 + 1, i // 4 + 1) for i in range(n)]
    elif kind == "onewidth":  # one width, rising heights
        b = [(top, i + 1) for i in range(n)]
    elif kind == "level":  # one height, all widths differ
        b = [(i + 1, top) for i in range(n)]
    else:  # a very tall narrow board before a long rising run
        b = [(1, 10**9)] + [(i + 1, i) for i in range(1, n)]
    rng.shuffle(b)
    print(n)
    for x, y in b:
        print(x, y)
    sys.exit()
print(n)
for i in range(1, n + 1):
    if kind == "up":
        print(i, i)
    else:
        print(rng.randint(1, top), rng.randint(1, top))
