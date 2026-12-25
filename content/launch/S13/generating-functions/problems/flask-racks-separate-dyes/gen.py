import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

flasks, k, kind = A[1], A[2], A[3]
racks = []
left = flasks
while left > 0:
    if kind == "singles":
        r = (1, 1)
    elif kind == "lines":
        r = (1, rng.randint(1, 5))
    elif kind == "rings":
        r = (2, rng.randint(3, 6))
    elif kind == "threes":
        r = (rng.randint(1, 2), 3)
    elif kind == "oneline":
        r = (1, flasks)
    elif kind == "onering":
        r = (2, flasks)
    elif kind == "big":
        r = (rng.randint(1, 2), max(3, flasks // 2)) if left == flasks else (1, rng.randint(1, 2))
    elif kind == "sizes":
        r = (rng.randint(1, 2), len(racks) + 3)
    else:
        r = (rng.randint(1, 2), rng.randint(1, max(1, min(left, rng.choice([4, 6, flasks // 3 + 1])))))
    sort, a = r
    a = min(a, left)
    if a < 3:
        sort = 1
    racks.append((sort, a))
    left -= a
rng.shuffle(racks)
print(len(racks), k)
for sort, a in racks:
    print(sort, a)
