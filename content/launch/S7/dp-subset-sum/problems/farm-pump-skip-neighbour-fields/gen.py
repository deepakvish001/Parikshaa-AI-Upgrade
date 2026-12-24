import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, t, lo, hi = A[1], A[2], A[3], A[4]
w = arr(n, lo, hi)
if A[5] == "even":
    w = [2 * (x // 2) + 2 for x in w]
    t = 19999
print(n, t)
print(*w)
