# Args: seed n S maxv mode. Prints one test: "n S", then the n daily rainfall values r[1..n].
# Size note: the statement allows n up to 10^5 and r[i] up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 99999 (at most 6 bytes
# per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every value uniform in 0..maxv
#   zeros  - every value is 0 (every block totals 0, so all n(n+1)/2 blocks count when S >= 0)
#   sparse - about 1 value in 10 is uniform in 1..maxv, the rest are 0 (long windows)
#   big    - every value uniform in maxv/2..maxv
#   spikes - values in 0..maxv/100, and about 1 in 50 is a spike of S + 1 (the window empties)
import random
import sys

args = sys.stdin.readline().split()
seed, n, S, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "zeros":
    r = [0] * n
elif mode == "sparse":
    r = [rng.randint(1, maxv) if rng.random() < 0.1 else 0 for _ in range(n)]
elif mode == "big":
    r = [rng.randint(maxv // 2, maxv) for _ in range(n)]
elif mode == "spikes":
    spike = min(10**9, S + 1)
    r = [spike if rng.random() < 0.02 else rng.randint(0, max(0, maxv // 100)) for _ in range(n)]
else:
    r = [rng.randint(0, maxv) for _ in range(n)]
print(n, S)
print(" ".join(map(str, r)))
