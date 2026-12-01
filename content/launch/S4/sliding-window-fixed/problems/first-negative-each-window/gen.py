# Args: seed n k maxv pneg mode. Prints one test: "n k", then the n ledger entries a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |a[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap, and so would the output (up to n numbers). So the tests
# with n = 2 * 10^5 use maxv <= 99 (at most 4 bytes per value), and the tests with values up to
# 10^9 use n up to 6 * 10^4.
# pneg is the chance (in percent) that an entry is negative in the random parts.
# Modes:
#   random - each entry is negative with chance pneg percent (in -maxv..-1), else in 0..maxv
#   sparse - every entry is positive except the very last one: a window scan finds no loss for
#            k steps in almost every window (the slow idea does about n * k steps)
#   front  - only the first entry is negative: every later window must print 0, so a queue that
#            never drops old indices keeps printing it
#   allneg - every entry is negative
#   zero   - entries are -1, 0 or 1 with many 0s (0 is not a loss)
#   desc   - a few negatives, each later one smaller than the one before (first != most negative)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv, pneg = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def entry():
    if rng.randrange(100) < pneg:
        return rng.randint(-maxv, -1)
    return rng.randint(0, maxv)


if mode == "sparse":
    a = [rng.randint(1, maxv) for _ in range(n)]
    a[-1] = -rng.randint(1, maxv)
elif mode == "front":
    a = [rng.randint(1, maxv) for _ in range(n)]
    a[0] = -rng.randint(1, maxv)
elif mode == "allneg":
    a = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "zero":
    a = [rng.choice([-1, 0, 0, 0, 1]) for _ in range(n)]
elif mode == "desc":
    a = [rng.randint(0, maxv) for _ in range(n)]
    v = -1
    for i in range(n):
        if rng.randrange(100) < pneg:
            a[i] = max(v, -maxv)
            v -= rng.randint(1, 3)
else:
    a = [entry() for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
