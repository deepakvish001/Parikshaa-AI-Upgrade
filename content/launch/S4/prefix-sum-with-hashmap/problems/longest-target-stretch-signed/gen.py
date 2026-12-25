# Args: seed n k maxv mode [len]. Prints one test: "n k", then the n daily changes a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |a[i]| up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 99 (at
# most 4 bytes per value), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random - every change uniform in -maxv..maxv
#   pos    - every change in 1..maxv (here a sliding window would also work)
#   plant  - changes in -maxv..maxv, then a block of len days somewhere is rewritten so that it
#            adds up to exactly k (its values stay inside -maxv..maxv)
#   prefix - like plant, but the block starts on day 1 (needs the start entry {0: -1})
#   repeat - a random walk pulled back towards 0, so totals repeat often and first and last
#            visits of a total are far apart
#   alt    - x, -x, y, -y, ... (useful with k = 0)
#   wrap   - like prefix, but the block of len days adds up to k + 2^32, so a 32-bit total takes
#            it for k; a short block at the end adds up to exactly k
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
plen = int(args[5]) if len(args) > 5 else 0
rng = random.Random(seed)


def block_with_sum(m, target):
    # m values in -maxv..maxv that add up to target (target must be reachable: |target| <= m * maxv)
    vals = [rng.randint(-maxv, maxv) for _ in range(m)]
    diff = target - sum(vals)
    order = list(range(m))
    rng.shuffle(order)
    for idx in order:
        if diff == 0:
            break
        if diff > 0:
            step = min(diff, maxv - vals[idx])
        else:
            step = max(diff, -maxv - vals[idx])
        vals[idx] += step
        diff -= step
    assert diff == 0
    return vals


if mode == "pos":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode in ("plant", "prefix"):
    m = min(plen, n)
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
    s = 0 if mode == "prefix" else rng.randint(0, n - m)
    a[s:s + m] = block_with_sum(m, k)
elif mode == "wrap":
    m = min(plen, n - 100)
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
    a[:m] = block_with_sum(m, k + 2**32)
    a[-100:] = block_with_sum(100, k)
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
elif mode == "alt":
    a = []
    while len(a) < n:
        x = rng.randint(1, maxv)
        a += [x, -x]
    a = a[:n]
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
