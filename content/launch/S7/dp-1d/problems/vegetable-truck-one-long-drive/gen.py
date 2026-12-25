import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed gap n k m | seed twogaps n k m | seed startgap n k m | seed shutmarket n k m | seed free n k m | seed max n k m  (or: seed n k m high shut)
if isinstance(A[1], str):
    mode = A[1]
    n, k, m = A[2], A[3], A[4]
    fee = [rng.randint(1, 10000) for _ in range(n)]  # stops 1..n
    if mode == "gap":  # one closed stretch that needs a long drive of exactly m
        fee[n // 2 : n // 2 + m - 1] = [-1] * (m - 1)
    elif mode == "twogaps":  # two closed stretches, only one long drive
        fee[n // 4 : n // 4 + m - 1] = [-1] * (m - 1)
        fee[n // 2 : n // 2 + m - 1] = [-1] * (m - 1)
    elif mode == "startgap":  # the long drive must be the very first one
        fee[: m - 1] = [-1] * (m - 1)
    elif mode == "shutmarket":  # the market itself is closed
        fee[-1] = -1
    elif mode == "free":  # every fee is zero, so the answer is 0, not -1
        fee = [0] * n
    else:  # max
        fee = [10000] * n
    print(n, k, m)
    print(*fee)
    sys.exit(0)

n, k, m, high, shut = A[1], A[2], A[3], A[4], A[5]
print(n, min(k, n), min(max(m, k), n))
print(*[-1 if rng.randrange(100) < shut else rng.randint(0, high) for _ in range(n)])
