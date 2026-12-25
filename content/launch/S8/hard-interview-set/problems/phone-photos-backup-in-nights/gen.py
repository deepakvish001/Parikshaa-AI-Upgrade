import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
# Args: seed n top [k [1 = only big photos]], or seed n top k mode. Modes: falling, rising,
# giant (one huge photo among tiny ones), exact (every night can be exactly equal)
if len(A) > 4 and isinstance(A[4], str):
    k, mode = A[3], A[4]
    if mode == "giant":
        s = arr(n, 1, 100)
        s[rng.randrange(n)] = top
    elif mode == "exact":
        size = n // k
        s = ([top] + [1] * (size - 1)) * k
    else:
        s = sorted(arr(n, 1, top), reverse=mode == "falling")
    print(len(s), k)
    print(*s)
    sys.exit()
print(n, rng.randint(1, n) if len(A) < 4 else A[3])
print(*arr(n, max(1, top // 2) if len(A) > 4 else 1, top))
