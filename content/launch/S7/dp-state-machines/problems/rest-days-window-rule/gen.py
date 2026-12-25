# Args: seed n w r hi [mode]. Modes: peaks (joy, nothing, a bigger joy, nothing, joy again), edges (the joyful days sit where two blocks of w meet), close (all joys almost equal), top (every day has joy hi).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[5] if len(A) > 5 else ""
if mode in ("peaks", "edges", "close", "top"):
    n, w, r, hi = A[1], A[2], A[3], A[4]
    if mode == "peaks":
        joy = []
        while len(joy) < n:
            x = rng.randint(hi // 2, hi - 2)
            joy += [x, 0, x + rng.randint(1, 2), 0, x, 0, 0, 0]
        joy = joy[:n]
    elif mode == "edges":
        joy = [rng.randint(hi // 2, hi) if i % w in (0, w - 1) else rng.randint(0, 9) for i in range(n)]
    elif mode == "close":
        joy = arr(n, hi - 5, hi)
    else:
        joy = [hi] * n
    print(n, w, r)
    print(*joy)
else:
    n, w, r, hi = A[1], A[2], A[3], A[4]
    print(n, w, r)
    print(*arr(n, 0, hi))
