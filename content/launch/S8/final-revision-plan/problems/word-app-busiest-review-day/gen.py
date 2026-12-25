import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n k hi [mode]. Learned days in 1..hi, k different gaps.
# Modes: tie, oneday, far, last (see below).


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, hi = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
print(n, k)
if mode == "":
    print(*arr(n, 1, hi))
    print(*rng.sample(range(1, max(hi, k) + 1), k))
else:
    gaps = rng.sample(range(1, 400), k)
    if mode == "tie":
        # every learning day has the same number of words, listed latest first
        each = 4
        learned = [400 * t for t in range(n // each, 0, -1) for _ in range(each)]
        learned += [1] * (n - len(learned))
    elif mode == "oneday":
        learned = [hi] * n
    elif mode == "far":
        learned = [hi - rng.randrange(100) for _ in range(n)]
        gaps = [hi - i for i in range(k)]
    elif mode == "last":
        # the heaviest day is the very last review day
        learned = [100 * (t + 1) for t in range(n - 100)] + [hi] * 100
        rng.shuffle(learned)
    print(*learned)
    print(*gaps)
