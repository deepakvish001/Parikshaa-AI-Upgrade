import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed k q hi
#   or: seed mode, all with 100000 deliveries:
#   "huge"    k = q and every time near 10^9, the total reaches 10^14
#   "spikes"  k = 3, bursts of 10^9 among 1s that must leave the window
#   "allwin"  k = q with small times, the window never fills before the end
#   "narrow"  k = 2, odd sums so every second average needs rounding down
if isinstance(A[1], str):
    mode, q = A[1], 100000
    if mode == "huge":
        k, times = q, arr(q, 10**9 - 1000, 10**9)
    elif mode == "spikes":
        k, times = 3, [10**9 if rng.random() < 0.2 else 1 for _ in range(q)]
    elif mode == "allwin":
        k, times = q, arr(q, 1, 9)
    else:
        k, times = 2, [2 * rng.randint(1, 10**8) + i % 2 for i in range(q)]
    print(k, q)
    print(*times)
    sys.exit()
k, q, hi = A[1], A[2], A[3]
print(k, q)
print(*arr(q, max(1, hi // 2) if hi > 1000 else 1, hi))
