# Args: seed n maxv mode [k]. Prints one test: n, then the n scores (each 0..maxv).
# Size note: the statement allows n up to 2 * 10^5 and scores up to 10^9, but 2 * 10^5 scores of
# 11 bytes would pass the 900 KB cap, and so would 2 * 10^5 distinct ranks of 6 digits in the output.
# So the tests with n = 2 * 10^5 use maxv = 999 (at most 4 bytes per score and ranks up to 1000), and
# the tests with scores up to 10^9 and all-different scores keep n at most 7 * 10^4.
# Modes:
#   random   - every score uniform in 0..maxv (ties likely when maxv is small)
#   distinct - n different scores from 0..maxv (needs maxv + 1 >= n)
#   same     - every score is maxv
#   few      - only k different scores (default 3), repeated
#   asc      - random scores in increasing order (the last team is rank 1)
#   desc     - random scores in decreasing order
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
k = int(args[4]) if len(args) > 4 else 3
rng = random.Random(seed)

if mode == "distinct":
    s = rng.sample(range(maxv + 1), n)
elif mode == "same":
    s = [maxv] * n
elif mode == "few":
    pool = rng.sample(range(maxv + 1), min(k, maxv + 1))
    s = [rng.choice(pool) for _ in range(n)]
elif mode == "asc":
    s = sorted(rng.randint(0, maxv) for _ in range(n))
elif mode == "desc":
    s = sorted((rng.randint(0, maxv) for _ in range(n)), reverse=True)
else:
    s = [rng.randint(0, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, s)))
