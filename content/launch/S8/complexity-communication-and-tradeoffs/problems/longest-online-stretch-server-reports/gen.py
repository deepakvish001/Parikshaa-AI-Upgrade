import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: m top full [mode] (after the seed). full is the percent of blocks that are
# online all the time (100 makes every block exactly top long). mode (full is ignored):
# "inner" the answer is inside one block; "chain" one long run over many full blocks
# between two partly online ones; "borders" no full block, the answer crosses one
# border; "restart" short full runs that each begin in the end of a partial block.

m, top, full = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
print(m)
special = rng.randint(m // 4, m // 2)
for i in range(m if mode else 0):
    size = rng.randint(top // 2, top)
    part = size // 100
    start, end = rng.randint(0, part), rng.randint(0, part)
    best = max(start, end)
    if mode == "inner" and i == special:
        best = size - start - end - 2
    elif mode == "chain":
        if i == special:
            end = size // 2
            best = max(start, end)
        elif special < i <= special + 50:
            start = end = best = size
        elif i == special + 51:
            start = size // 2
            best = max(start, end)
    elif mode == "borders" and i in (special, special + 1):
        if i == special:
            end = size - start - 1
        else:
            start = size - end - 1
        best = max(start, end)
    elif mode == "restart":
        if i % 4 in (1, 2):
            start = end = best = size
        elif i % 4 == 0:
            end = rng.randint(size // 3, size // 2)
            best = max(start, end)
    print(size, start, end, best)
for _ in range(0 if mode else m):
    size = top if full == 100 else rng.randint(1, top)
    if rng.randrange(100) < full:
        print(size, size, size, size)
        continue
    start = rng.randint(0, size - 1)
    if rng.random() < 0.5:
        start = rng.randint(0, min(size - 1, 2))
    end = rng.randint(0, size - 1 - start)
    best = max(start, end)
    room = size - start - end - 2
    if room > best and rng.random() < 0.5:
        best = rng.randint(best + 1, room)
    print(size, start, end, best)
