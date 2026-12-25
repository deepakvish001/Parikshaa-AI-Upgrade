# Args: seed n lo hi kind. Kinds: sub (t is a sum of some cans), even (all cans even, t odd), any; lastodd (only the last can is odd, t odd), same (equal cans), every (all cans are needed), skipfirst (the first can must be left out).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if A[4] in ("lastodd", "same", "every", "skipfirst"):
    n, lo, hi = A[1], A[2], A[3]
    if A[4] == "lastodd":
        v = [2 * x for x in arr(n - 1, lo // 2 + 1, hi // 2)]
        last = v[0] + 1 if v[0] < hi else v[0] - 1
        t = last + sum(v[n // 2 : n // 2 + 20])
        v.append(last)
    elif A[4] == "same":
        v = [hi] * n
        t = hi * (n // 3)
    elif A[4] == "every":
        v = arr(n, lo, hi)
        t = sum(v)
    else:
        rest = [2 * x for x in arr(n - 1, lo // 2 + 1, hi // 2)]
        t = sum(rest[: len(rest) // 2])
        v = [hi - 1 if hi % 2 == 0 else hi] + rest
    print(n, t)
    print(*v)
else:
    n, lo, hi, kind = A[1], A[2], A[3], A[4]
    v = arr(n, lo, hi)
    if kind == "sub":
        pick = [x for x in v if rng.random() < 0.5] or [v[-1]]
        t = sum(pick)
        while t > 20000:
            t -= pick.pop()
    elif kind == "even":
        v = [2 * (x // 2) + 2 for x in v]
        t = min(19999, sum(v) // 2 | 1)
    else:
        t = rng.randint(1, min(20000, sum(v)))
    print(n, t)
    print(*v)
