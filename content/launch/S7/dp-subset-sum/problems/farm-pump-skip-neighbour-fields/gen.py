# Args: seed n t lo hi kind. Kinds: even (even fields, odd t), any; peaks (two big fields two apart), every (all of every other field fits), middle (a field slightly bigger than its two neighbours), uneven (big and small fields, pump not full).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if A[5] in ("peaks", "every", "middle", "uneven"):
    n, t, lo, hi = A[1], A[2], A[3], A[4]
    if A[5] == "peaks":
        w = []
        while len(w) < n:
            w += [rng.randint(hi - 5, hi), lo, lo, rng.randint(hi - 5, hi), lo]
        w = w[:n]
        t = 19999
    elif A[5] == "every":
        w = arr(n, lo, hi)
        t = 20000
    elif A[5] == "middle":
        x = rng.randint(lo, hi)
        w = [x, x + 1, x]
        t = 2 * x
        n = 3
    else:
        w = [rng.randint(lo, hi) if rng.random() < 0.5 else rng.randint(1, 5) for _ in range(n)]
        t = min(t, 20000)
    print(n, t)
    print(*w)
else:
    n, t, lo, hi = A[1], A[2], A[3], A[4]
    w = arr(n, lo, hi)
    if A[5] == "even":
        w = [2 * (x // 2) + 2 for x in w]
        t = 19999
    print(n, t)
    print(*w)
