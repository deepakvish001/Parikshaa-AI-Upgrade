import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
# Args: seed n top [mode]. Modes: equal (every strength top), rising (sorted), zigzag (strong and weak
# in turn), seam (two strong halves of one group sit at the two ends of the list), onegiant.
MODE = A.pop() if isinstance(A[-1], str) else ""
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
print(n)
a = arr(n, 1, top)
if MODE == "equal":
    a = [top] * n
elif MODE == "rising":
    a.sort()
elif MODE == "zigzag":
    a = [rng.randint(top - 20, top) if i % 2 else rng.randint(1, 20) for i in range(n)]
elif MODE == "seam":
    a = arr(n, 1, 20)
    a[0] = a[n - 1] = top // 2
    a[n // 2] = top
elif MODE == "onegiant":
    a = arr(n, 1, 10)
    a[rng.randrange(n)] = top
print(*a)
