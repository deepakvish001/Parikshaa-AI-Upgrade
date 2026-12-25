import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, g, c, high = A[1], A[2], A[3], A[4], A[5]
# Args: seed n L g c high [mode]
# mode 0: random earnings
# mode 1: two good jobs on both sides of the best single window
# mode 2: rare busy days among empty ones
mode = A[6] if len(A) > 6 else 0
print(n, min(L, n), min(g, n), c)
if mode == 1:
    block = [0, high * 2 // 3, high * 2 // 3, high, high, high * 2 // 3, high * 2 // 3, 0]
    e = [block[i % len(block)] for i in range(n)]
elif mode == 2:
    e = [high if rng.randrange(20) == 0 else 0 for _ in range(n)]
else:
    e = arr(n, 0, high)
print(*e)
