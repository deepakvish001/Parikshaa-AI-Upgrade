"""Args: seed n m d top mode
mode: mix (random bills from 1 to top), same (every bill is m),
      gap (partners exactly d apart and d + 1 apart; needs m >= 6),
      half (every remainder is 0 or m // 2; m even).
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, d, top, mode = A[1], A[2], A[3], A[4], A[5]
print(n, m, d)
if mode == "same":
    print(*[m] * n)
elif mode == "gap":
    # one pair exactly d apart and one pair d + 1 apart, repeated; all other bills are 1
    bill = [1] * n
    step = 2 * d + 4
    for i in range(0, n - step, step):
        r = rng.randint(2, m // 2 - 1)
        bill[i], bill[i + d] = r, m - r
        bill[i + 1], bill[i + d + 2] = r + m, 2 * m - r
    print(*bill)
elif mode == "half":
    print(*[m * rng.randint(1, 50) + rng.choice([0, m // 2]) for _ in range(n)])
else:
    print(*arr(n, 1, top))
