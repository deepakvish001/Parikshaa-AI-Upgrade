# Args: seed n d lo hi mode. Prints one test: "n d", then the n stall positions in random order.
# Size note: the stated limits are n <= 2 * 10^5 and positions up to 10^9, but 2 * 10^5 positions of
# 10 digits would be over the 900 KB input cap. So the tests with n = 2 * 10^5 use positions of at
# most 3 digits (hi <= 999), and the tests with positions near 10^9 stop at 7 * 10^4 stalls.
# mode (positions in lo..hi):
#   rand    - uniform
#   dup     - only about 8 different positions, many stalls on each
#   chain   - groups of 4 like b, b+d, b+d+1, b+d+2 with gaps: pairing each stall with its nearest
#             allowed neighbour wastes stalls (catches the nearest-partner greedy)
#   flat    - uniform, printed sorted from largest to smallest (catches forgetting to sort)
#   rainbow - an evenly spaced row: matching ends inward fails in the middle (catches ends-inward)
import random
import sys

args = sys.stdin.readline().split()
seed, n, d, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if mode == "rand":
    x = [rng.randint(lo, hi) for _ in range(n)]
elif mode == "dup":
    pool = [rng.randint(lo, hi) for _ in range(8)]
    x = [rng.choice(pool) for _ in range(n)]
elif mode == "chain":
    x = []
    b = lo
    while len(x) < n:
        for v in (b, b + d, b + d + 1, b + d + 2):
            x.append(min(hi, v))
        b += 2 * d + rng.randint(3, 5)
        if b > hi:
            b = lo + rng.randint(0, max(0, d))
    x = x[:n]
elif mode == "flat":
    x = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "rainbow":
    step = max(1, (hi - lo) // max(1, n))
    x = [lo + step * t for t in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

if mode != "flat":
    rng.shuffle(x)
sys.stdout.write(f"{n} {d}\n" + " ".join(map(str, x)) + "\n")
