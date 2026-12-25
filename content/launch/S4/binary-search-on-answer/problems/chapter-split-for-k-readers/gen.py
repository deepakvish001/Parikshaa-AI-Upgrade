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
#   exact  - k blocks of n//k chapters (the last takes the rest), each block summing to exactly maxv:
#            the answer is maxv and every block is full, so "<" for "<=" or a limit off by 1 fails
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "exact":
    k = max(1, min(k, n))
    size = n // k
    p = []
    for b in range(k):
        m = size if b < k - 1 else n - size * (k - 1)
        w = [rng.randint(50, 150) for _ in range(m)]
        sw = sum(w)
        block = [maxv * x // sw for x in w]
        block[0] += maxv - sum(block)
        p += block
elif mode == "equal":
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
