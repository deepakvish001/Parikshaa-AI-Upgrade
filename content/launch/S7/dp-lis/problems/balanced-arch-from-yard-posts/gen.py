import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top kind. kind: up, hill, any, twin, lopsided, plateau, decoy, down.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
if kind == "twin":  # many arches of one size: the first top must win
    print(n)
    w = rng.randint(3, 6)
    unit = list(range(1, w + 1)) + list(range(w - 1, 1, -1))
    print(*(([1] + unit * n)[:n]))
elif kind == "lopsided":  # long rise, short fall
    print(n)
    f = rng.randint(3, 40)
    print(*(list(range(1, n - f + 1)) + list(range(f, 0, -1))))
elif kind == "plateau":  # steps of equal heights: rise and fall must be strict
    print(n)
    s = rng.randint(3, 9)
    half = [i // s + 1 for i in range(n // 2)]
    print(*(half + half[::-1] + [1] * (n % 2)))
elif kind == "decoy":  # a tall post early: the longest run so far does not end here
    print(n)
    a = []
    while len(a) < n:
        k = rng.randint(3, 30)
        a += list(range(100, 100 + k)) + [1] + list(range(99 + k, 99, -1))[: rng.randint(1, k)] + [rng.randint(1, 5)]
    print(*a[:n])
elif kind == "down":
    print(n)
    print(*range(n, 0, -1))
else:
    print(n)
    if kind == "up":
        print(*range(1, n + 1))
    elif kind == "hill":
        k = n // 2
        print(*(sorted(arr(k, 1, top)) + sorted(arr(n - k, 1, top), reverse=True)))
    else:
        print(*arr(n, 1, top))
