import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed kind n K. Besides random, narrow and wide:
#   star   one very cheap day out and a long stay window: its returns fill the whole answer
#   down   return fares fall day by day, so the best return is at the far end of the window
#   up     return fares rise day by day, so the best return is at the near end
#   equal  every fare is the same, so one price repeats K times
#   late   the stay is so long that only the first few days out have any trip
kind, n, K = A[1], A[2], A[3]
if kind in ("star", "down", "up", "equal", "late"):
    lo, hi = 1, n
    if kind == "star":
        a = arr(n, 900000, 10**6)
        a[rng.randint(0, 9)] = 1
        b = arr(n, 1, 1000)
    elif kind == "equal":
        a, b = [500] * n, [700] * n
    elif kind == "late":
        lo = n - 250
        a, b = arr(n, 1, 10**6), arr(n, 1, 10**6)
    else:
        lo = rng.randint(1, 50)
        hi = rng.randint(n // 2, n)
        a = arr(n, 1, 1000)
        b = sorted(arr(n, 1, 10**6), reverse=kind == "down")
    print(n, K, lo, hi)
    print(*a)
    print(*b)
    sys.exit()
if kind == "random":
    lo = rng.randint(1, max(1, n // 2))
    hi = rng.randint(lo, n)
    V = 30 if n < 100 else 10**6
elif kind == "narrow":
    lo = rng.randint(1, max(1, n // 2))
    hi = lo
    V = 9
else:
    lo, hi, V = 1, n, 10**6
print(n, K, lo, hi)
print(*arr(n, 1, V))
print(*arr(n, 1, V))
