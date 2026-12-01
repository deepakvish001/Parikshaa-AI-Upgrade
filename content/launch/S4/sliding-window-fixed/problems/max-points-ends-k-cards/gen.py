# Args: seed n k maxv mode. Prints one test: "n k", then the n card points p[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |p[i]| up to 10^9, but 2 * 10^5 values of
# 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random    - every point uniform in -maxv..maxv
#   pos       - every point in 0..maxv
#   neg       - every point in -maxv..-1 (every pick hurts, but k cards must be taken)
#   midbig    - small points at both ends, maxv points in the middle: the k best consecutive cards
#               are out of reach (catches "window of size k")
#   greedytrap- the cards next to the left end are 0 with one big card hidden k - 1 deep, the right
#               end shows small positive cards: picking the bigger end walks right and misses it
#   edgebig   - big points near both ends, small in the middle (the answer mixes left and right)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
small = max(1, maxv // 10)

if mode == "pos":
    p = [rng.randint(0, maxv) for _ in range(n)]
elif mode == "neg":
    p = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "midbig":
    p = [rng.randint(-small, small) for _ in range(n)]
    lo = max(0, n // 2 - k // 2)
    for i in range(lo, min(n, lo + k)):
        p[i] = maxv
elif mode == "greedytrap":
    tiny = max(1, maxv // (4 * k))  # k right cards add up to at most maxv / 4
    p = [rng.randint(1, tiny) for _ in range(n)]
    for i in range(min(k, n)):
        p[i] = 0
    p[min(k, n) - 1] = maxv
else:
    if mode == "edgebig":
        p = [rng.randint(-maxv, small) for _ in range(n)]
        for i in range(n):
            if i < k // 2 + 1 or i >= n - (k - k // 2) - 1:
                p[i] = rng.randint(maxv // 2, maxv)
    else:
        p = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, p)))
