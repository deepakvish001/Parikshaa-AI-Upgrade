import random
import sys

# Args: seed n lo hi            random weights
#       seed MODE               aimed shapes:
#   low-top   a case where loading with the lightest possible heaviest cart is not fairest
#   high-low  a case where loading with the heaviest possible lightest cart is not fairest
#   dominant  one or two heavy sacks and light ones that cannot make up for them
#   clumps    forty sacks in two weights

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def loadings(w):
    states = {(0, 0, 0)}
    for x in w:
        states = {tuple(sorted(s[:i] + (s[i] + x,) + s[i + 1:])) for s in states for i in range(3)}
    return states


if isinstance(A[1], str):
    if A[1] in ("low-top", "high-low"):
        while True:
            w = arr(rng.randint(6, 9), 1, 30)
            states = loadings(w)
            best = min(c - a for a, b, c in states)
            if A[1] == "low-top":
                top = min(s[2] for s in states)
                other = min(c - a for a, b, c in states if c == top)
            else:
                low = max(s[0] for s in states)
                other = min(c - a for a, b, c in states if a == low)
            if other > best:
                break
    elif A[1] == "dominant":
        w = [30] * rng.randint(1, 2) + arr(rng.randint(6, 12), 1, 4)
        rng.shuffle(w)
    else:
        big = rng.randint(17, 30)
        k = rng.randint(3, 8)
        w = [big] * k + [rng.randint(7, 13)] * (40 - k)
        rng.shuffle(w)
    print(len(w))
    print(*w)
    sys.exit()

n, lo, hi = A[1], A[2], A[3]
print(n)
print(*arr(n, lo, hi))
