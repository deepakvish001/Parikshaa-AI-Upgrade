import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed every n step | seed max n | seed trap n  (or: seed n hi)
if isinstance(A[1], str):
    mode = A[1]
    n = A[2]
    if mode == "every":  # only the multiples of step are cheap
        fee = [1 if i % A[3] == 0 else 10000 for i in range(1, n + 1)]
    elif mode == "max":
        fee = [10000] * n
    else:  # trap: nearly equal cheap halts, so the last hop matters
        fee = [rng.choice([1, 1, 2, 100]) for _ in range(n)]
    print(n)
    print(*fee)
    sys.exit(0)

n, hi = A[1], A[2]
print(n)
print(*arr(n, 1, hi))
