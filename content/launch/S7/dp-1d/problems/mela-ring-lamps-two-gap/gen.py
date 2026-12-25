import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed greedy n | seed joint n | seed thirds n r | seed max n  (or: seed n hi)
if isinstance(A[1], str):
    mode = A[1]
    n = A[2]
    if mode == "greedy":  # one big stall blocks two slightly smaller ones
        block = [9000, 1, 10000, 1, 9000, 1, 1, 1]
        joy = [block[i % 8] for i in range(n)]
    elif mode == "joint":  # two big stalls that are too close across the joint
        joy = [1] * n
        joy[0] = joy[n - 2] = 10000
    elif mode == "thirds":  # the big stalls are those with i % 3 == r
        joy = [rng.randint(9000, 10000) if i % 3 == A[3] else rng.randint(1, 10) for i in range(n)]
    else:  # max
        joy = [10000] * n
    print(n)
    print(*joy)
    sys.exit(0)

n, hi = A[1], A[2]
print(n)
print(*arr(n, 1, hi))
