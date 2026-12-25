import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed k q hi kind   (kind: "mix" random order, "up" sorted rising)
#   or: seed mode, all with 100000 sessions:
#   "dups"  only three page values, large k (equal sessions count separately)
#   "down"  falling values, the line settles early and never moves again
#   "half"  k = 50000, so -1 for the first half and then the line appears
#   "swap"  small values first, then large ones replace the whole top set
if isinstance(A[1], str):
    mode, q = A[1], 100000
    if mode == "dups":
        k, values = 30000, [rng.choice((10, 11, 12)) for _ in range(q)]
    elif mode == "down":
        k, values = 500, sorted(arr(q, 1, 10**9), reverse=True)
    elif mode == "half":
        k, values = 50000, arr(q, 1, 10**9)
    else:
        k, values = 20000, arr(q // 2, 1, 1000) + arr(q - q // 2, 10**6, 10**9)
    print(k, q)
    print(*values)
    sys.exit()
k, q, hi, kind = A[1], A[2], A[3], A[4]
print(k, q)
values = arr(q, 1, hi)
if kind == "up":
    values.sort()
print(*values)
