import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n fee lo hi [spikes]
# Points are uniform in [lo, hi]. With "spikes", about one match in ten is instead a loss of very
# different sizes, so the best match to shield keeps changing.
n, fee, lo, hi = A[1], A[2], A[3], A[4]
print(n, fee)
points = arr(n, lo, hi)
if len(A) > 5 and A[5] == "spikes":
    points = [-rng.randint(1, 10 ** rng.randint(1, 5)) if rng.random() < 0.1 else p for p in points]
print(*points)
