# Args: seed n hi t [mode] (t = 0: a sum of some acts). Modes: all (every act is needed), none (no pick lasts t), spare (every act can be left out), late (one long act at the end is needed), pairs (acts of equal length).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[4] if len(A) > 4 else ""
if mode in ("all", "none", "spare", "late", "pairs"):
    n, hi = A[1], A[2]
    if mode == "all":
        d = arr(n, 1, hi)
        t = sum(d)
    elif mode == "none":
        d = [2 * x for x in arr(n, 1, hi // 2)]
        t = min(9999, sum(d) // 2 | 1)
    elif mode == "spare":
        d = [hi] * n
        t = hi * (n // 2)
    elif mode == "late":
        d = [2 * x for x in arr(n - 1, 1, hi // 2)]
        last = 2 * hi + 1
        t = last + sum(d[: n // 3])
        d.append(last)
    else:
        d = [x for x in arr(n // 2, 1, hi) for _ in (0, 1)]
        t = sum(d) - d[0]
    print(len(d), t)
    print(*d)
else:
    n, hi, t = A[1], A[2], A[3]
    d = arr(n, 1, hi)
    if t == 0:
        t = max(1, min(10**4, sum(x for x in d if rng.random() < 0.5)))
    print(n, t)
    print(*d)
