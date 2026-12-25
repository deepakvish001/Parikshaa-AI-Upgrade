import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed m B c r top [mode]. Modes: exact (all machines equal, B fills whole blocks),
# skew (one fast machine, the rest slow), longrest (every machine near top, rest dominates).


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, B, c, r, top = A[1], A[2], A[3], A[4], A[5]
if len(A) > 6:
    mode = A[6]
    if mode == "exact":
        B = B // (m * c) * m * c
    print(m, B, c, r)
    if mode == "exact":
        print(*[top] * m)
    elif mode == "skew":
        print(1, *[top] * (m - 1))
    else:
        print(*arr(m, top - 3, top))
    sys.exit()

print(m, B, c, r)
print(*arr(m, max(1, top // 2), top))
