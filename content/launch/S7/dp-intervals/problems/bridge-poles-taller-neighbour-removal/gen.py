import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n top [mode]. Modes: equal (every pole at top), rising (sorted heights), zigzag (tall and
# short in turn), tallends (tall fixed poles, short ones between, one tall in the middle).
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
print(n)
h = arr(n, 1, top)
if MODE == "equal":
    h = [top] * n
elif MODE == "rising":
    h.sort()
elif MODE == "zigzag":
    h = [rng.randint(top - 20, top) if i % 2 else rng.randint(1, 20) for i in range(n)]
elif MODE == "tallends":
    h = arr(n, 1, 10)
    h[0] = h[n - 1] = h[n // 2] = top
print(*h)
