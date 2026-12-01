# Args: seed n lo hi mode. Prints one test: n, then the n post positions, all in lo..hi.
# Size note: the statement allows n up to 2 * 10^5 and positions from -10^9 to 10^9, but 2 * 10^5
# positions of up to 12 bytes would pass the 900 KB cap. So the tests with n = 2 * 10^5 use positions
# in 0..999 (at most 4 bytes each), and the tests with positions near +-10^9 keep n at most 7 * 10^4.
# Modes:
#   random   - every position uniform in lo..hi (repeats possible)
#   distinct - n different positions from lo..hi (needs hi - lo + 1 >= n)
#   two      - 2 clusters: half the posts near lo, half near hi, so the widest gap is in the middle
#   firstgap - 1 post at lo, the rest packed near hi: the widest gap is the first one after sorting
#   lastgap  - 1 post at hi, the rest packed near lo: the widest gap is the last one after sorting
#   dup      - only 3 different positions (lo, hi and 1 between), repeated
#   even     - posts every few metres with small random jitter, shuffled (many equal gaps)
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
width = hi - lo
pack = max(1, width // 50)

if n == 1:
    p = [rng.randint(lo, hi)]
elif mode == "distinct":
    p = rng.sample(range(lo, hi + 1), n)
elif mode == "two":
    h = n // 2
    p = [rng.randint(lo, lo + pack) for _ in range(h)] + [rng.randint(hi - pack, hi) for _ in range(n - h)]
elif mode == "firstgap":
    p = [lo] + [rng.randint(hi - pack, hi) for _ in range(n - 1)]
elif mode == "lastgap":
    p = [hi] + [rng.randint(lo, lo + pack) for _ in range(n - 1)]
elif mode == "dup":
    mid = rng.randint(lo, hi)
    p = [lo, hi] + [rng.choice((lo, mid, hi)) for _ in range(n - 2)]
elif mode == "even":
    step = max(1, width // n)
    p = [min(hi, lo + i * step + rng.randint(0, max(0, step // 4))) for i in range(n)]
else:
    p = [rng.randint(lo, hi) for _ in range(n)]
rng.shuffle(p)
print(n)
print(" ".join(map(str, p)))
