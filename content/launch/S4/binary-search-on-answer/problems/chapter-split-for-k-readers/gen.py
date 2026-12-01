# Args: seed n k maxv mode. Prints one test: "n k", then the n page counts p[1..n].
# Size note: the statement allows n up to 10^5 and p[i] up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 9999 (at most 5 bytes per
# value), and the tests with page counts up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every p[i] uniform in 1..maxv
#   equal  - every p[i] = maxv
#   onebig - small chapters (1..maxv/50) with 1 chapter of maxv somewhere: the longest chapter decides
#   rise   - page counts sorted upwards, so the last readers get the long chapters
#   tiny   - every p[i] in 1..3, with k close to n: the fewest blocks is far below k, so the split
#            must leave chapters for the readers still to come
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "equal":
    p = [maxv] * n
elif mode == "onebig":
    p = [rng.randint(1, max(1, maxv // 50)) for _ in range(n)]
    p[rng.randrange(n)] = maxv
elif mode == "rise":
    p = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "tiny":
    p = [rng.randint(1, min(3, maxv)) for _ in range(n)]
else:
    p = [rng.randint(1, maxv) for _ in range(n)]
k = max(1, min(k, n))
print(n, k)
print(" ".join(map(str, p)))
