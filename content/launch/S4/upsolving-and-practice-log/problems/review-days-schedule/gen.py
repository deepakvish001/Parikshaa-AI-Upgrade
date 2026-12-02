# Args: seed m maxd mode. Prints one test: "m", then the m days d_1..d_m.
# Size note: the statement allows m up to 2 * 10^4 and d up to 10^9. With no two reviews on the same day the
# output has 4m lines; 8 * 10^4 lines like "1000000021 1" would be about 1 MB, over the 900 KB test cap.
# So the tests with m = 2 * 10^4 use maxd up to 10^6 (lines of at most 10 bytes), and the tests with days
# near 10^9 use m up to 1.5 * 10^4.
# Modes:
#   random - every day uniform in 1..maxd
#   high   - every day uniform in maxd - 10^5 + 1..maxd (large day numbers, the top of the range)
#   dup    - only a few different days, each logged many times (many mistakes on one day)
#   dense  - days in 1..max(1, m // 3): many reviews of different mistakes land on the same day
#   far    - distinct days 25 apart, so no two reviews share a day (the longest output)
#   same   - every mistake on day maxd (4 output lines, each count m)
import random
import sys

args = sys.stdin.readline().split()
seed, m, maxd = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "high":
    lo = max(1, maxd - 100000 + 1)
    d = [rng.randint(lo, maxd) for _ in range(m)]
elif mode == "dup":
    pool = [rng.randint(1, maxd) for _ in range(rng.randint(1, 5))]
    d = [rng.choice(pool) for _ in range(m)]
elif mode == "dense":
    top = max(1, min(maxd, m // 3))
    d = [rng.randint(1, top) for _ in range(m)]
elif mode == "far":
    step = 25
    start = rng.randint(1, max(1, maxd - step * (m - 1)))
    d = [start + step * i for i in range(m)]
    rng.shuffle(d)
elif mode == "same":
    d = [maxd] * m
else:
    d = [rng.randint(1, maxd) for _ in range(m)]
print(m)
print(" ".join(map(str, d)))
