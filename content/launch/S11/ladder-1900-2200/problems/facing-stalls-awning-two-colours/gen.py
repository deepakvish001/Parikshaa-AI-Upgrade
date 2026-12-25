import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
lanes = []
M = 10**7
if kind == "small":
    p, q = rng.randint(1, 5), rng.randint(1, 5)
    top = rng.choice([2, 10, 30])
    nr, nb = arr(p, 0, top), arr(p, 0, top)
    sr, sb = arr(q, 0, top), arr(q, 0, top)
    for _ in range(rng.randint(0, 14)):
        lanes.append((rng.randint(1, p), rng.randint(1, q), rng.randint(1, top)))
else:
    p = q = 200
    nr, nb = arr(p, 0, M), arr(p, 0, M)
    sr, sb = arr(q, 0, M), arr(q, 0, M)
    if kind == "random":
        for _ in range(3000):
            lanes.append((rng.randint(1, p), rng.randint(1, q), rng.randint(1, M // 4)))
    elif kind == "huge":
        nr, nb, sr, sb = [M] * p, [M] * p, [M] * q, [M] * q
        nb = [0] * p
        sb = [0] * q
        nr = [M] * p
        for _ in range(3000):
            lanes.append((rng.randint(1, p), rng.randint(1, q), M))
    elif kind == "rich":
        nr, nb, sr, sb = [M] * p, [M] * p, [M] * q, [M] * q
        lanes.append((1, 1, 1))
    elif kind == "chain":
        nr, nb = [1000] * p, [1000] * p
        sr, sb = [1000] * q, [1000] * q
        nr[0], sr[q - 1] = 0, 0
        for i in range(200):
            lanes.append((i + 1, i + 1, M - i))
            if i + 1 < 200:
                lanes.append((i + 2, i + 1, M - 200 - i))
    elif kind == "tempting":
        nr, nb = [0] * p, arr(p, 1, 3000)
        sr, sb = [0] * q, arr(q, 1, 3000)
        for _ in range(3000):
            lanes.append((rng.randint(1, p), rng.randint(1, q), rng.randint(100, 600)))
    else:
        for i in range(3000):
            lanes.append((i % 15 + 1, i // 15 + 1, M))
print(p, q, len(lanes))
for row in (nr, nb, sr, sb):
    print(*row)
for x in lanes:
    print(*x)
