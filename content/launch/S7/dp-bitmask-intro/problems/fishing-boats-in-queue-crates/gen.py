import random
import sys

# Modes (Args: seed mode):
#   empty: small boats sit between the few big ones and must leave empty
#   exact: boat limits are exact sums of hidden groups, no spare room
#   impossible: one crate is heavier than every boat
#   late: only boats near the end of a queue of 100 can carry anything
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n = A[1], 17
    w = arr(n, 100, 1000)
    if mode == "exact":
        cuts = [0] + sorted(rng.sample(range(1, n), 5)) + [n]
        cap = [sum(w[a:b]) for a, b in zip(cuts, cuts[1:])]
        rng.shuffle(w)
    elif mode == "empty":
        cap = []
        for _ in range(12):
            cap += arr(rng.randint(1, 3), 1, 99) + [rng.randint(1200, 1800)]
    elif mode == "late":
        cap = arr(94, 1, 99) + arr(6, 2500, 3000)
    else:
        cap = arr(100, 900, 1500)
        w[rng.randrange(n)] = 10**9
    print(n, len(cap))
    print(*w)
    print(*cap)
    sys.exit()

n, k, wtop, clo, chi = A[1], A[2], A[3], A[4], A[5]
print(n, k)
print(*arr(n, max(1, wtop // 3), wtop))
print(*arr(k, clo, chi))
