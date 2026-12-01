# Args: seed n maxv mode. Prints one test: "n", then the n prices p[1..n] (each 1..maxv).
# Size note: the statement allows n up to 2 * 10^5 and prices up to 10^9, but 2 * 10^5 prices of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 999 (at most
# 4 bytes per price), and the tests with prices up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - every price uniform in 1..maxv
#   falling - prices never go up (the answer is 0)
#   rising  - prices never go down (buy on day 1, sell on day n)
#   equal   - every price is the same (the answer is 0)
#   minlate - high prices first, the lowest price near the end, so max - min over all days is
#             far bigger than any real trade
#   zigzag  - prices go up and down in short waves
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "falling":
    p = sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
elif mode == "rising":
    p = sorted(rng.randint(1, maxv) for _ in range(n))
elif mode == "equal":
    c = rng.randint(1, maxv)
    p = [c] * n
elif mode == "minlate":
    hi = max(2, maxv * 3 // 4)
    p = [rng.randint(hi, maxv) if i < n - 3 else rng.randint(1, max(1, maxv // 10)) for i in range(n)]
    p[0] = maxv
elif mode == "zigzag":
    p, x = [], rng.randint(1, maxv)
    step = max(1, maxv // 20)
    for i in range(n):
        x += rng.randint(-step, step)
        x = min(maxv, max(1, x))
        p.append(x)
else:
    p = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, p)))
