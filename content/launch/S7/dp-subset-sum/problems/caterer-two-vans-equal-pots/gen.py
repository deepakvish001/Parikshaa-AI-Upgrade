# Args: seed n lo hi [mode]. Modes: onebig (one heavy pot among light ones), halves (just over half the pots are heavy), steps (few pots of near weights, so heavy-first loading misses), twins (pots in equal pairs).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[4] if len(A) > 4 else ""
if mode in ("onebig", "halves", "steps", "twins"):
    n, lo, hi = A[1], A[2], A[3]
    if mode == "onebig":
        w = [hi] + arr(n - 1, lo, lo + 1)
    elif mode == "halves":
        w = arr(n // 2 + 2, hi - 5, hi) + arr(n - n // 2 - 2, lo, lo + 5)
    elif mode == "steps":
        w = arr(n, lo, hi)
    else:
        w = [x for x in arr(n // 2, lo, hi) for _ in (0, 1)]
    rng.shuffle(w)
    print(len(w))
    print(*w)
else:
    n, lo, hi = A[1], A[2], A[3]
    print(n)
    print(*arr(n, lo, hi))
