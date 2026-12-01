# Args: seed n maxv mode [len]. Prints one test: n, then the n daily changes a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |a[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every change uniform in -maxv..maxv
#   pos    - every change in 1..maxv: no stretch adds up to 0, the answer is 0
#   zero   - every change is 0: the whole list is the answer
#   alt    - x, -x, y, -y, ...: many zero stretches, the longest is (almost) the whole list
#   plant  - changes in 1..maxv, with a zero stretch of length len (pairs x, -x shuffled) planted
#            at a random place: the planted stretch is the answer unless something longer appears
#   prefix - like plant, but the planted stretch starts on day 1 (needs the start entry {0: -1})
#   wrap   - blocks 10^9 10^9 10^9 10^9 294967296 (each block adds up to 2^32): all positive, so
#            the answer is 0, but a 32-bit running total wraps back to the same value every block
#   repeat - a running total that keeps coming back: random walk in -maxv..maxv that is pulled
#            back towards 0, so the first and last visit of a total are far apart
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
plen = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)


def zero_block(m):
    # m values in -maxv..maxv (m even: pairs x, -x; m odd: one extra 0) that add up to 0
    vals = []
    for _ in range(m // 2):
        x = rng.randint(1, maxv)
        vals += [x, -x]
    if m % 2:
        vals.append(0)
    rng.shuffle(vals)
    return vals


if mode == "pos":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "zero":
    a = [0] * n
elif mode == "alt":
    a = []
    while len(a) < n:
        x = rng.randint(1, maxv)
        a += [x, -x]
    a = a[:n]
elif mode in ("plant", "prefix"):
    m = min(plen, n)
    block = zero_block(m)
    s = 0 if mode == "prefix" else rng.randint(0, n - m)
    a = [rng.randint(1, maxv) for _ in range(n)]
    a[s:s + m] = block
elif mode == "wrap":
    blk = [10**9, 10**9, 10**9, 10**9, 294967296]
    a = [blk[i % 5] for i in range(n)]
elif mode == "repeat":
    a = []
    pre = 0
    for _ in range(n):
        lo, hi = -maxv, maxv
        if pre > 3 * maxv:
            hi = 0
        elif pre < -3 * maxv:
            lo = 0
        x = rng.randint(lo, hi)
        a.append(x)
        pre += x
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
