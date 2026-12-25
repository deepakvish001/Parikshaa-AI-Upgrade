# Args: seed n k lo hi [mode]. Modes: harbour (every day is good, harbour days cost), badnorth (north loses, a tiny first trip opens south), turns (north and south are rich in alternate blocks), lose (every day loses).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[5] if len(A) > 5 else ""
if mode in ("harbour", "badnorth", "turns", "lose"):
    n, k, lo, hi = A[1], A[2], A[3], A[4]
    if mode == "harbour":
        north, south = arr(n, hi - 3, hi), arr(n, hi - 3, hi)
    elif mode == "badnorth":
        north, south = arr(n, lo, -1), arr(n, 1, hi)
    elif mode == "lose":
        north, south = arr(n, lo, -1), arr(n, lo, -1)
    else:
        north, south, side = [], [], 0
        while len(north) < n:
            for _ in range(rng.randint(2, 30)):
                good, bad = rng.randint(1, hi), rng.randint(lo, 0)
                north.append(good if side == 0 else bad)
                south.append(bad if side == 0 else good)
            side ^= 1
        north, south = north[:n], south[:n]
    print(n, k)
    print(*north)
    print(*south)
else:
    n, k, lo, hi = A[1], A[2], A[3], A[4]
    print(n, k)
    print(*arr(n, lo, hi))
    print(*arr(n, lo, hi))
