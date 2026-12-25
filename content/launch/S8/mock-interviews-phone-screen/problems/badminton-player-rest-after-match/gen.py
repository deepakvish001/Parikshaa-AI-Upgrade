import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n top low high [mode]. mode 0: fees from top/2 to top, rests from low to high;
# 1: fees grow with the rest, so picking by fee per blocked day fails; 2: every rest runs
# exactly to just before the last tournament.
n, top, low, high = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else 0
print(n)
if mode == 1:
    rest = arr(n, low, high)
    unit = top // (high + 2)
    print(*[(r + 1) * unit + rng.randint(0, unit // 2) for r in rest])
    print(*rest)
    sys.exit()
if mode == 2:
    print(*arr(n, max(1, top // 2), top))
    print(*[max(0, n - 2 - i) for i in range(n)])
    sys.exit()
print(*arr(n, max(1, top // 2), top))
print(*arr(n, low, high))
