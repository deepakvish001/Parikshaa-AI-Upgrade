import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n d top [mode]. mode: valley (dear items with a cheap one in between), flat (every price top),
# random (any prices).
if len(A) > 4:
    n, d, top, mode = A[1:5]
    print(n, d)
    if mode == "random":
        print(*arr(n, 1, top))
    elif mode == "valley":
        print(*[rng.randint(1, 3) if rng.randint(1, 3) == 1 else rng.randint(top // 2, top) for _ in range(n)])
    else:
        print(*[top] * n)
    sys.exit()
n, d, top = A[1], A[2], A[3]
print(n, d)
print(*arr(n, 1, top))
