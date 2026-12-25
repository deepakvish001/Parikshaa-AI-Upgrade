import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, hi = A[1], A[2], A[3]
print(n, d)
if len(A) > 4:
    h = 1
    out = []
    for _ in range(n):
        out.append(h)
        h = min(hi, h + rng.randint(0, 2 * d))
    print(*out)
else:
    print(*arr(n, 1, hi))
