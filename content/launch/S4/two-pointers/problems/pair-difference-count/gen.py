# Args: seed n k lo hi mode. Prints one test: "n k", then the n heights.
# Size note: the stated limits are n <= 2 * 10^5 and heights up to 10^9, but 2 * 10^5 heights of
# 10 digits would be over the 900 KB input cap. So the tests with n near 2 * 10^5 use heights of at
# most 3 or 4 digits (hi <= 9999), and the tests with heights near 10^9 stop at 7 * 10^4 students.
# mode (the heights, all in lo..hi):
#   rand   - uniform in lo..hi, in random order
#   equal  - every height is lo
#   ap     - heights lo + k * t for random t: many pairs differ by exactly k (k = 0: all equal lo)
#   two    - only the heights lo and hi, mixed (with k = hi - lo every lo-hi pair counts)
#   desc   - uniform in lo..hi, printed from tallest to shortest
#   runs   - about 20 different heights, each repeated many times
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if mode == "rand":
    h = [rng.randint(lo, hi) for _ in range(n)]
elif mode == "equal":
    h = [lo] * n
elif mode == "ap":
    top = (hi - lo) // k if k > 0 else 0
    h = [lo + k * rng.randint(0, top) for _ in range(n)]
elif mode == "two":
    h = [lo if rng.random() < 0.5 else hi for _ in range(n)]
elif mode == "desc":
    h = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "runs":
    pool = sorted(set(rng.randint(lo, hi) for _ in range(20)))
    if k > 0:
        pool += [x + k for x in pool if x + k <= hi]
    h = [rng.choice(pool) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, h)) + "\n")
