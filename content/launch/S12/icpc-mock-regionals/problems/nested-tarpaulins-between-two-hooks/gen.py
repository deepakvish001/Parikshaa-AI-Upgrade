import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
n, size, kind = A[1], A[2], A[3]
if kind == "fix":
    print(*[1, A[4]])
    print(A[5], A[6])
else:
    pegs = []
    width = size
    if kind == "any":
        width = rng.randint(1, size)
        pegs = [(rng.randint(-size, size), rng.randint(1, size)) for _ in range(n)]
    elif kind == "under":
        width = rng.randint(2, size)
        pegs = [(rng.randint(0, width), rng.randint(1, size)) for _ in range(n)]
    elif kind == "rays":
        width = size
        for _ in range(n):
            k = rng.randint(1, 4)
            u, v = rng.choice([(1, 1), (1, 2), (2, 1), (0, 1), (-1, 1), (3, 1)])
            if rng.random() < 0.5:
                pegs.append((u * k, v * k))
            else:
                pegs.append((width - u * k, v * k))
    elif kind == "same":
        width = rng.randint(2, size)
        base = [(rng.randint(0, width), rng.randint(1, size)) for _ in range(3)]
        pegs = [rng.choice(base) for _ in range(n)]
    elif kind == "chain":
        width = size
        top = rng.randint(n + 1, max(n + 1, size // 2))
        pegs = [(width // 2, top - i) for i in range(n)]
    elif kind == "close":
        width = size
        top = size * 2 // 5
        pegs = [(k + 1, 2 * k + 1) for k in range(top - n, top)]
    elif kind == "side":
        width = 10**9
        pegs = []
        step = width // (2 * n + 2)
        for i in range(n):
            pegs.append((i % 3 * step + 1, i + 1))
    else:
        width = size
        pegs = [(rng.randint(-size, size), rng.randint(size - 1000, size)) for _ in range(n)]
    rng.shuffle(pegs)
    print(len(pegs), width)
    for u, v in pegs:
        print(u, v)
