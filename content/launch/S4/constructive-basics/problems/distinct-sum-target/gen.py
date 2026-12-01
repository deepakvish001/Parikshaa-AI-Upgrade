# Args: seed t maxn mode fixn. Prints one test file: t, then t lines "n s".
# n is maxn for every test when fixn is 1, else uniform in 1..maxn. The total of n is kept at
# most 10^5: when the sizes would pass it, the last ones are cut down.
# Size note: the statement allows n up to 10^5, but an answer of 10^5 values near 10^9 is about
# 1.1 MB, over the 900 KB cap. So the tests with n = 10^5 use targets whose answer is short
# (s near the lower bound, or no answer at all), and the tests whose values are mostly near 10^9
# (s at the upper bound) use n up to 7 * 10^4, about 770 KB.
# With low = n(n+1)/2 and high = n * 10^9 - n(n-1)/2, the modes pick s as follows:
#   feas   - uniform in low..high (an answer exists)
#   small  - uniform in low..low + 3n (short answer)
#   low    - s = low;  lowm1 - s = low - 1;  high - s = high;  highp1 - s = high + 1
#   edges  - each test one of low, low - 1, high, high + 1 or a random feasible s
#   out    - no answer: low - 1, high + 1, or a random s between high and 2 * 10^14
#   near   - uniform in high - 3 * 10^9 .. high (the largest values sit at the cap 10^9)
#   cap1   - s uniform in 10^9 - 5 .. 2 * 10^9 + 5 (around the cap for 1 or 2 tickets)
# s is always kept in 1..2 * 10^14.
import random
import sys

CAP = 10**9
SMAX = 2 * 10**14
LIMIT = 100000
args = sys.stdin.readline().split()
seed, t, maxn, mode, fixn = int(args[0]), int(args[1]), int(args[2]), args[3], int(args[4])
rng = random.Random(seed)
ns = [maxn if fixn else rng.randint(1, maxn) for _ in range(t)]
total = 0
for i in range(len(ns)):
    room = LIMIT - total - (len(ns) - i - 1)
    if ns[i] > room:
        ns[i] = max(1, room)
    total += ns[i]


def pick(n, m):
    low = n * (n + 1) // 2
    high = n * CAP - n * (n - 1) // 2
    if m == "edges":
        m = rng.choice(["low", "lowm1", "high", "highp1", "feas"])
    if m == "out":
        r = rng.randint(0, 2)
        if r == 0:
            return low - 1
        if r == 1:
            return high + 1
        return rng.randint(high + 1, SMAX)
    if m == "feas":
        return rng.randint(low, high)
    if m == "small":
        return rng.randint(low, low + 3 * n)
    if m == "low":
        return low
    if m == "lowm1":
        return low - 1
    if m == "high":
        return high
    if m == "highp1":
        return high + 1
    if m == "near":
        return rng.randint(max(low, high - 3 * CAP), high)
    if m == "cap1":
        return rng.randint(CAP - 5, 2 * CAP + 5)
    raise SystemExit("unknown mode " + m)


lines = []
for n in ns:
    s = min(SMAX, max(1, pick(n, mode)))
    lines.append(f"{n} {s}")
print(len(ns))
print("\n".join(lines))
