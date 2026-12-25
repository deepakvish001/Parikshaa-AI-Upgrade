import random
import sys

# Args: seed n m D top mode. mode 0: random connected; 1: long line; 2: random rides;
# 3: the discount parity can only be fixed by going round a small triangle;
# 4: two routes, the dearer one at full price wins with the offer;
# 5: many better and better prices reach one hub with many rides;
# 6: stop n is cut off in a big graph; 7: line of top fares, total past 32 bits.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, D, top, mode = A[1], A[2], A[3], A[4], A[5]
rides = []
if mode == 3:
    rides = [(1, 2, 1), (2, 3, 1), (3, 1, 1)]
    at = 1
    for v in range(4, n + 1):
        rides.append((at, v, top if (v - 4) % 2 == 0 else rng.randint(1, 9)))
        at = v
    D = top
elif mode == 4:
    half = (n - 2) // 2
    for start, fares in ((2, (100, 100)), (2 + half, (10, 200))):
        at = 1
        for i in range(half):
            rides.append((at, start + i, fares[i % 2]))
            at = start + i
        rides.append((at, n, fares[half % 2]))
    D = 200
    rng.shuffle(rides)
elif mode == 5:
    k = (n - 2) // 2
    hub = k + 2
    for i in range(k):
        rides.append((1, i + 2, i + 1))
        rides.append((i + 2, hub, 10 * k - 2 * i))
    for v in range(hub + 1, n):
        rides.append((hub, v, rng.randint(1, 1000)))
    rides.append((n - 1, n, top))
    D = 0
elif mode == 6:
    for i in range(2, n):
        rides.append((rng.randint(1, i - 1), i, rng.randint(1, top)))
    while len(rides) < m:
        x, y = rng.sample(range(1, n), 2)
        rides.append((x, y, rng.randint(1, top)))
elif mode == 7:
    rides = [(i, i + 1, top) for i in range(1, n)]
elif mode == 1:
    for i in range(n - 1, 0, -1):
        rides.append((i, i + 1, rng.randint(1, top)))
else:
    if mode == 0:
        for i in range(2, n + 1):
            if len(rides) < m:
                rides.append((rng.randint(1, i - 1), i, rng.randint(1, top)))
    while len(rides) < m:
        x, y = rng.sample(range(1, n + 1), 2)
        rides.append((x, y, rng.randint(1, top)))
print(n, len(rides), D)
for row in rides:
    print(*row)
