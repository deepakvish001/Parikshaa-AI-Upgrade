import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, kind = A[1], A[2], A[3]
pairs = []
if kind == "random":
    pairs = [(rng.randint(1, m), rng.randint(1, m)) for _ in range(n)]
else:
    order = list(range(1, m + 1))
    rng.shuffle(order)
    pos = 0
    if kind == "tree":
        size = m
        while pos < m and len(pairs) < n:
            k = min(m - pos, rng.randint(1, size if size < 9 else 9))
            block = order[pos:pos + k]
            for i in range(1, k):
                pairs.append((block[i], block[rng.randrange(i)]))
            pos += k
    elif kind == "chain":
        for i in range(1, m):
            pairs.append((order[i], order[i - 1]))
    elif kind in ("cycles", "selfs", "mixed"):
        while pos < m:
            if kind == "selfs":
                k = rng.randint(1, 3)
            elif kind == "cycles":
                k = rng.randint(2, 3)
            else:
                k = rng.randint(1, 6)
            block = order[pos:pos + k]
            k = len(block)
            pos += k
            for i in range(1, k):
                pairs.append((block[i], block[rng.randrange(i)]))
            mode = rng.randrange(3)
            if kind == "selfs":
                pairs.append((block[0], block[0]))
            elif kind == "cycles":
                pairs.append((block[0], block[-1]))
            elif mode == 1:
                pairs.append((block[0], block[-1]))
    elif kind == "over":
        for i in range(1, m):
            pairs.append((order[i], order[rng.randrange(i)]))
        pairs = pairs[:max(0, n - 2)]
        pairs.append((order[0], order[0]))
        pairs.append((order[-1], order[-1]))
    pairs = pairs[:n]
    if not pairs:
        pairs = [(1, 1)]
    rng.shuffle(pairs)
    pairs = [(v, u) if rng.random() < 0.5 else (u, v) for u, v in pairs]
print(m, len(pairs))
for u, v in pairs:
    print(u, v)
