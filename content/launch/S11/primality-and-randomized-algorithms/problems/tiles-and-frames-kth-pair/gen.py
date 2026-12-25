import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, want = A[1], A[2], A[3]
if want == "first":
    k = 1
elif want == "last":
    k = n
elif want == "mid":
    k = (n + 1) // 2
else:
    k = rng.randint(1, n)
if kind == "sorted":
    tiles = list(range(1, n + 1))
    frames = tiles[:]
elif kind == "reversed":
    tiles = list(range(n, 0, -1))
    frames = tiles[:]
elif kind == "opposite":
    tiles = list(range(1, n + 1))
    frames = tiles[::-1]
elif kind == "pipe":
    tiles = list(range(1, n + 1, 2)) + list(range(n - n % 2, 0, -2))
    frames = tiles[:]
elif kind == "zigzag":
    tiles = []
    for i in range(1, n // 2 + 1):
        tiles += [i, n + 1 - i]
    if n % 2:
        tiles.append(n // 2 + 1)
    frames = tiles[:]
else:
    tiles, frames = perm(n), perm(n)
print(n, k)
print(*tiles)
print(*frames)
