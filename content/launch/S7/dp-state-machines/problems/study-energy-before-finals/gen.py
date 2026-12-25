# Args: seed n cap hi [mode]. Modes: rising (two weak days, then strong ones), spikes (few very big days among tiny ones), flat (every day is worth hi), weakthird (a weak day at random spots in a strong run).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[4] if len(A) > 4 else ""
if mode in ("rising", "spikes", "flat", "weakthird"):
    n, cap, hi = A[1], A[2], A[3]
    if mode == "rising":
        gain = []
        while len(gain) < n:
            gain += arr(cap, 1, 9) + arr(cap, hi - 100, hi)
        gain = gain[:n]
    elif mode == "spikes":
        gain = [rng.randint(hi - 100, hi) if rng.random() < 0.08 else rng.randint(0, 9) for _ in range(n)]
    elif mode == "flat":
        gain = [hi] * n
    else:
        gain = [rng.randint(0, hi // 10) if rng.random() < 0.3 else rng.randint(hi - 500, hi) for _ in range(n)]
    print(n, cap)
    print(*gain)
else:
    n, cap, hi = A[1], A[2], A[3]
    print(n, cap)
    print(*arr(n, 0, hi))
