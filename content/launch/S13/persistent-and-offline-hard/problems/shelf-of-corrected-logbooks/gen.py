import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
if kind in ("same", "back", "deepend"):
    p = [rng.randint(1, max(1, min(top, 9))) for _ in range(n)]
elif kind == "ones":
    p = [1] * n
else:
    p = [rng.randint(1, top) for _ in range(n)]
now = [list(p)]  # used only for small n
print(n, q)
print(*p)
fast = n * q > 10**6
last = list(p)
walk = list(range(1, n + 1))
rng.shuffle(walk)
for j in range(1, q + 1):
    f = rng.randrange(j)
    x = rng.randint(1, n)
    v = rng.randint(1, top)
    if kind == "same":
        # a long chain in which every copy writes the number that is there already
        f = j - 1
        x = walk[j % n]
        v = p[x - 1]
        if rng.random() < 0.001:
            v = p[x - 1]
    elif kind == "back":
        # changes near the end that are taken back later, so many books are equal
        f = j - 1 if rng.random() < 0.9 else rng.randrange(j)
        x = rng.randint(max(1, n - 5), n)
        v = p[x - 1] if rng.random() < 0.6 else rng.randint(1, top)
    elif kind == "deepend":
        # the first half is written again with the same numbers, the last page decides
        f = j - 1
        x = walk[j % n] if j < q * 3 // 4 else n
        v = p[x - 1] if j < q * 3 // 4 else rng.randint(1, top)
    elif kind == "star":
        f = 0
    elif kind == "chain":
        f = j - 1
    elif kind == "ones":
        f = max(0, j - rng.randint(1, 3))
        v = rng.choice((1, 1, top))
    elif kind == "front":
        f = max(0, j - rng.randint(1, 50))
        x = rng.randint(1, min(n, 3))
    print(f, x, v)
