# Args: seed n k maxv mode. Prints one test: "n k", then the n nightly rates c[1..n].
# Size note: the statement allows n up to 2 * 10^5 and c[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 3 bytes per value), and the tests with rates near 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - every rate uniform in 0..maxv
#   high     - every rate in maxv - maxv // 10 .. maxv (big totals, for the 64-bit tests)
#   zero     - every rate is 0 (every window ties, the answer starts on night 1)
#   periodic - a short block repeated, so many windows tie
#   lastbest - random rates in maxv // 2 .. maxv, but the last k nights are 0: the last window wins alone
#   firstbest- the first k nights are 0, the rest random in 1..maxv: the first window wins alone
#   down     - rates never go up from night to night, so the last window is the cheapest
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "high":
    c = [rng.randint(maxv - maxv // 10, maxv) for _ in range(n)]
elif mode == "zero":
    c = [0] * n
elif mode == "periodic":
    block = [rng.randint(0, maxv) for _ in range(rng.randint(1, 4))]
    c = [block[i % len(block)] for i in range(n)]
elif mode == "lastbest":
    c = [rng.randint(maxv // 2, maxv) for _ in range(n - k)] + [0] * k
elif mode == "firstbest":
    c = [0] * k + [rng.randint(1, maxv) for _ in range(n - k)]
elif mode == "down":
    c = sorted((rng.randint(0, maxv) for _ in range(n)), reverse=True)
else:
    c = [rng.randint(0, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, c)))
