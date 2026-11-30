# Args: seed n mode [k]. Prints one test.
# Modes:
#   tiny     - songs from 1..k (default 4): many repeats, short streaks
#   random   - songs from 1..k (default n): some repeats
#   distinct - all n songs different, spread up to 10^8: the streak is the whole day
#   cycle    - the same k songs again and again (a rotated cycle), so the best streak is k long
#   backjump - blocks like x y y x: an old copy of x sits to the left of the streak again and again,
#              which is what breaks "left = last[x] + 1" without the check
#   late     - repeats everywhere except 1 long distinct stretch near the end
#   big      - songs near 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
k = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
B = 10**9
a = []
if mode == "tiny":
    k = k or 4
    a = [rng.randint(1, k) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(1, B // 10 + 1), n)
elif mode == "cycle":
    k = k or 3
    songs = rng.sample(range(1, B + 1), k)
    shift = rng.randrange(k)
    a = [songs[(i + shift) % k] for i in range(n)]
elif mode == "backjump":
    while len(a) < n:
        x, y = rng.sample(range(1, 10 * n + 10), 2)
        a.extend([x, y, y, x])
    a = a[:n]
elif mode == "late":
    k = k or max(1, n // 10)
    a = [rng.randint(1, 3) for _ in range(n)]
    lo = max(0, n - k - rng.randint(0, max(0, n // 20)))
    fresh = rng.sample(range(10, B + 1), min(k, n - lo))
    a[lo:lo + len(fresh)] = fresh
elif mode == "big":
    k = k or 50
    a = [rng.randint(B - k, B) for _ in range(n)]
else:
    k = k or n
    a = [rng.randint(1, k) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
