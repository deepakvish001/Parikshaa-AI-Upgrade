"""Args: seed mode [...].

rand d c q keys : random openings.
anti            : large desk and cupboard, all files new (slow for list searches).
swap            : d+c files opened in a circle, so each one comes back from a full cupboard.
refresh         : a few hot files are opened again and again while new files push the desk.
deep            : desk of one, huge cupboard; files near the newest end of the cupboard are asked for.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[1]
if mode == "swap":
    d, c, q = rng.randint(2, 60), rng.randint(2, 60), 50000
    print(d, c, q)
    ids = rng.sample(range(1, 10**5 + 1), d + c)
    print(*(ids[i % (d + c)] for i in range(q)))
elif mode == "refresh":
    d, c, q = rng.randint(4, 8), rng.randint(4, 8), 50000
    print(d, c, q)
    hot = list(range(1, d))
    print(*(rng.choice(hot) if rng.random() < 0.6 else rng.randint(1, d + 2 * c) for _ in range(q)))
elif mode == "deep":
    q, half = 50000, 25000
    print(1, 10**5, q)
    ids = rng.sample(range(1, 10**5 + 1), half)
    rest = [ids[half - 2 - rng.randrange(50)] for _ in range(q - half)]
    print(*(ids + rest))
elif mode == "anti":
    q = 50000
    print(25000, 25000, q)
    ids = list(range(1, q + 1))
    rng.shuffle(ids)
    print(*ids)
else:
    d, c, q, keys = A[2], A[3], A[4], A[5]
    print(d, c, q)
    print(*arr(q, 1, keys))
