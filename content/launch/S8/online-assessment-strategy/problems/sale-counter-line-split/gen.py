import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n k m lo hi [mode]. mode: short (fewer than n places), heavy (one very slow customer),
# blocks (equal times that fill every counter), wrapcap (k times m passes 32 bits), tight (slow, close times).
if len(A) > 6:
    n, k, m, lo, hi, mode = A[1:7]
    if mode == "short":
        assert k * m < n
    t = arr(n, lo, hi)
    if mode == "heavy":
        t[rng.randrange(n)] = 10**6
    if mode == "blocks":
        t = [hi] * n
    print(n, k, m)
    print(*t)
    sys.exit()
n, k, m, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, k, m)
print(*arr(n, lo, hi))
