# Args: seed n top maxv mode. Prints one test: n, then the n heights h[1..n], strictly rising up
# to marker `top` and strictly falling after it. top = 0 picks a random top marker.
# Heights are in 0..maxv (maxv <= 10^9). The top gets a height near maxv, and each side gets
# different heights below it, so both sides are strict.
# Modes:
#   random - each side is a random sorted sample of heights below the top
#   dense  - each side is consecutive heights right below the top (every step is 1 millimetre)
#   close  - random sides, but the marker next to the top on each side is exactly 1 below it
import random
import sys

args = sys.stdin.readline().split()
seed, n, top, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if top <= 0:
    top = rng.randint(1, n)
left, right = top - 1, n - top
need = max(left, right)
peak = rng.randint(max(need + 1, maxv - maxv // 10), maxv)

if mode == "dense":
    up = list(range(peak - left, peak))
    down = list(range(peak - 1, peak - 1 - right, -1))
elif mode == "close":
    up = sorted(rng.sample(range(0, peak - 1), left - 1)) + [peak - 1] if left > 0 else []
    down = [peak - 1] + sorted(rng.sample(range(0, peak - 1), right - 1), reverse=True) if right > 0 else []
else:
    up = sorted(rng.sample(range(0, peak), left))
    down = sorted(rng.sample(range(0, peak), right), reverse=True)
h = up + [peak] + down
print(n)
print(" ".join(map(str, h)))
