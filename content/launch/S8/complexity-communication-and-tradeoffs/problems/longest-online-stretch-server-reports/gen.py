import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, top, full = A[1], A[2], A[3]
print(m)
for _ in range(m):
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
