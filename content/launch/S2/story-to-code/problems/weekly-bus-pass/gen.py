# Args: seed n tmax cmax pmax [mode]. Prints one test.
# Modes: random (default: p is near the ticket cost of an average week, so both choices happen),
#        tie (p equals the ticket cost of one full week, so that week is a tie),
#        swing (busy weeks and quiet weeks take turns), big (c = cmax and p = pmax, so totals are huge).
import random
import sys

args = sys.stdin.readline().split()
seed, n, tmax, cmax, pmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def clamp(x):
    return max(1, min(pmax, x))


if mode == "swing":
    trips = []
    for i in range(n):
        busy = (i // 7) % 2 == 0
        trips.append(rng.randint(tmax * 4 // 5, tmax) if busy else rng.randint(0, tmax // 5))
else:
    trips = [rng.randint(0, tmax) for _ in range(n)]
if mode == "big":
    c, p = cmax, pmax
else:
    c = rng.randint(1, cmax)
    week = c * 7 * tmax // 2
    p = clamp(rng.randint(week // 2 + 1, week * 3 // 2 + 1))
if mode == "tie":
    w = rng.randrange(n // 7) if n >= 7 else 0
    p = clamp(c * sum(trips[7 * w: 7 * w + 7]))
print(n, c, p)
print(" ".join(map(str, trips)))
