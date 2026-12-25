# Args: seed n lo hi L R mode. Prints one test: "n L R", then the n daily prices p[1..n].
# Size note: the statement allows n up to 2 * 10^5 and prices up to 10^9, but 2 * 10^5 prices of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use prices of at most
# 3 digits (hi <= 999), and the tests with prices up to 10^9 keep n <= 7 * 10^4.
# Modes:
#   random - every price uniform in lo..hi
#   inband - every price uniform in L..R (every stretch counts: n * (n + 1) / 2, above 2^31 for
#            n >= 65536)
#   spikes - prices below L most of the time, a price in the band now and then (1 in 8), and a
#            price above R now and then (1 in 50), so runs are long and many stretches peak low
#   edges  - every price is one of L - 1, L, R, R + 1 (clamped to lo..hi), to test both ends
#   onepeak - every price below L except 1 price in L..R near the middle: the count is
#             (i + 1) * (n - i) for that day i, above 2^31
#   below   - every price below L (answer 0)
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, L, R = (int(x) for x in args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def clamp(v):
    return max(lo, min(hi, v))


if mode == "inband":
    p = [rng.randint(L, R) for _ in range(n)]
elif mode == "spikes":
    p = []
    for _ in range(n):
        t = rng.randint(1, 400)
        if t <= 8:
            p.append(rng.randint(R + 1, hi) if R < hi else R)
        elif t <= 58:
            p.append(rng.randint(L, R))
        else:
            p.append(rng.randint(lo, L - 1) if lo < L else L)
elif mode == "edges":
    choices = [clamp(L - 1), clamp(L), clamp(R), clamp(R + 1)]
    p = [rng.choice(choices) for _ in range(n)]
elif mode in ("onepeak", "below"):
    p = [rng.randint(lo, L - 1) if lo < L else L for _ in range(n)]
    if mode == "onepeak":
        p[rng.randint(n // 3, (2 * n) // 3) if n > 2 else 0] = rng.randint(L, R)
else:
    p = [rng.randint(lo, hi) for _ in range(n)]
print(n, L, R)
print(" ".join(map(str, p)))
