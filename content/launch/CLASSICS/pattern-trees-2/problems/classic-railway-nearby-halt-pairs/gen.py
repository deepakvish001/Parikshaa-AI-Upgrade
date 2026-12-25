import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, form = A[1], A[2], A[3]
left = [0] * (n + 1)
right = [0] * (n + 1)
free = [(1, 0), (1, 1)]
spine = 1
for i in range(2, n + 1):
    if form == "random":
        p, side = free.pop(rng.randrange(len(free)))
    elif form == "deep":
        p, side = free.pop(rng.randrange(max(0, len(free) - 3), len(free)))
    elif form == "chain":
        p, side = i - 1, rng.randint(0, 1)
    elif form == "comb":
        p, side = spine, i % 2
        if side == 1:
            spine = i
    elif form == "stem":
        if i == 2:
            p, side = 1, 0
        else:
            p, side = (i + 1) // 2, (i + 1) % 2
    else:
        p, side = i // 2, i % 2
    (right if side else left)[p] = i
    free.append((i, 0))
    free.append((i, 1))
print(n, d)
for i in range(1, n + 1):
    print(left[i], right[i])
