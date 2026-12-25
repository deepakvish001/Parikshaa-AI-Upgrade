import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
m = A[3]
big = 1000000000
roads = []


def road(u, v, f, w):
    roads.append((u, v, f, w))


def pair():
    u = rng.randint(1, n)
    v = rng.randint(1, n - 1)
    if v >= u:
        v += 1
    return u, v


if n > 1:
    if kind in ("random", "big", "same", "two"):
        for _ in range(m):
            u, v = pair()
            if kind == "random":
                road(u, v, rng.randint(1, 10), rng.randint(1, 10))
            elif kind == "big":
                road(u, v, rng.randint(big // 2, big), rng.randint(big // 2, big))
            elif kind == "same":
                road(u, v, 7, rng.randint(1, 3))
            else:
                road(u, v, rng.choice([1, 20]), rng.randint(1, 4))
    elif kind in ("line", "zigzag", "down"):
        for k in range(m):
            u = 1 + k % (n - 1)
            if kind == "line":
                road(u, u + 1, rng.randint(1, 30), rng.randint(1, 5))
            elif kind == "zigzag":
                road(u, u + 1, big if k % 2 == 0 else 1, big)
            else:
                road(u, u + 1, max(1, big - k * 1000), rng.randint(1, 5))
    elif kind == "hub":
        half = m // 2
        for k in range(half):
            road(1, 2, k + 1, rng.randint(1, 3))
        for k in range(m - half):
            road(2, n, k + 1, big - rng.randint(0, 5))
    elif kind in ("tower", "towertop"):
        # one road per level between 1 and 2: about 2*m states, each facing m - 1 roads
        base = 0 if kind == "tower" else big - m
        for k in range(1, m):
            road(1, 2, base + k, rng.randint(1, 3))
        road(2, n, base + 1, big)
    elif kind == "cut":
        for _ in range(m):
            u = rng.randint(1, n - 1)
            v = rng.randint(1, n - 1)
            if u != v:
                road(u, v, rng.randint(1, 50), rng.randint(1, 50))
    elif kind == "star":
        for k in range(m):
            road(2, 1 + 2 * (k % 2 == 1) if n > 2 else 1, rng.randint(1, big), rng.randint(1, 100))
print(n, len(roads))
for r in roads:
    print(*r)
