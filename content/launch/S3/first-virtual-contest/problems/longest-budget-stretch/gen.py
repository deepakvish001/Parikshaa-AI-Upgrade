# Args: seed mode n v w. Prints one input: t, then t trips ("n B", then n video sizes).
# n is the size of 1 trip, or the sum of n for the many-trip modes; sizes are from 1 to v.
# B is built so that a stretch of about w videos fits (w = 0: B is random).
# Modes:
#   small  - up to 6 tiny trips, n from 1 to 10 (the brute checks these)
#   many   - many short trips, the sum of n about n
#   tmax   - 10^4 trips of n videos each (use n = 10)
#   one    - 1 trip, random sizes, B = the sum of a random stretch of w videos plus a little
#   flat   - 1 trip, every size equal to v, B = w * v: n - w + 1 stretches tie
#   huge   - 1 trip, B = 10^14: the whole playlist fits
#   big    - 1 trip, sizes near v and B = w * v + something: sums pass 2^31 at once
#   spikes - 1 trip, small sizes with some sizes above B: the window must jump past them
#   endtie - 1 trip: the longest stretches sit at the very end of the playlist
#   none   - trips where every size is above B: the answer is 0 0
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), args[1]
n = int(args[2]) if len(args) > 2 else 8
v = int(args[3]) if len(args) > 3 else 10
w = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
CAP = 10**14


def budget(a, w):
    if w <= 0 or w > len(a):
        lo = rng.randrange(len(a))
        hi = rng.randint(lo, min(len(a) - 1, lo + rng.randint(0, 5)))
        return max(1, min(CAP, sum(a[lo:hi + 1]) + rng.randint(-2, 2)))
    lo = rng.randint(0, len(a) - w)
    return min(CAP, sum(a[lo:lo + w]) + rng.randint(0, max(0, v // 3)))


def rand_trip(m):
    a = [rng.randint(1, v) for _ in range(m)]
    return budget(a, rng.randint(0, m)), a


trips = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        trips.append(rand_trip(rng.randint(1, 10)))
elif mode == "many":
    left = n
    while left > 0 and len(trips) < 10**4:
        m = min(left, rng.randint(1, 40))
        trips.append(rand_trip(m))
        left -= m
elif mode == "tmax":
    for _ in range(10**4):
        trips.append(rand_trip(n))
elif mode == "flat":
    trips.append((w * v, [v] * n))
elif mode == "huge":
    trips.append((CAP, [rng.randint(1, v) for _ in range(n)]))
elif mode == "big":
    a = [rng.randint(v - 1000, v) for _ in range(n)]
    trips.append((w * v + rng.randint(0, v // 2), a))
elif mode == "spikes":
    B = w * v
    a = [rng.randint(1, v) if rng.random() > 0.02 else B + rng.randint(1, v) for _ in range(n)]
    trips.append((B, a))
elif mode == "endtie":
    # cheap videos only near the end: the 2 longest stretches end at n - 2 and n - 1
    a = [rng.randint(v // 2, v) for _ in range(n - w - 1)] + [1] * (w + 1)
    a[n - w - 2] = v
    trips.append((w, a))
elif mode == "none":
    for _ in range(rng.randint(1, 5)):
        m = rng.randint(1, max(1, n))
        B = rng.randint(1, v - 1)
        trips.append((B, [rng.randint(B + 1, v) for _ in range(m)]))
else:
    a = [rng.randint(1, v) for _ in range(n)]
    trips.append((budget(a, w), a))
out = [str(len(trips))]
for B, a in trips:
    out.append(f"{len(a)} {B}")
    out.append(" ".join(map(str, a)))
print("\n".join(out))
