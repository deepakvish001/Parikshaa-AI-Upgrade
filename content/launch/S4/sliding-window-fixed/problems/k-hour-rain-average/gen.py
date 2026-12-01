# Args: seed n k maxv mode. Prints one test: "n k T", then the n hourly readings r[1..n].
# Size note: the statement allows n up to 2 * 10^5 and readings up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 3 bytes per value), and the tests with readings up to 10^9 use n up to 7 * 10^4.
# Modes (T is chosen from the data, so the answer is never trivially 0 or all by accident):
#   mid      - readings uniform in 0..maxv, T = the median window total // k (about half are heavy)
#   tie      - a block of k readings repeated, adjusted so every window totals exactly T * k, then a
#              few readings lowered by 1: those windows fall to T * k - 1 (catches > instead of >=)
#   zero     - readings uniform in 0..maxv, T = 0: every window is heavy
#   none     - readings uniform in 0..maxv, T = the largest window total // k + 1: no window is heavy
#   lastonly - small readings, the last k hours are maxv, T = maxv: only the last window is heavy
#   firstonly- the first k hours are maxv, the rest small, T = maxv: only the first window is heavy
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mid"
rng = random.Random(seed)
small = maxv // 4


def window_totals(r):
    out = [sum(r[:k])]
    for i in range(k, n):
        out.append(out[-1] + r[i] - r[i - k])
    return out


if mode == "tie":
    block = [rng.randint(0, maxv) for _ in range(k)]
    extra = sum(block) % k
    j = 0
    while extra > 0:
        if block[j % k] > 0:
            block[j % k] -= 1
            extra -= 1
        j += 1
    t = sum(block) // k
    r = [block[i % k] for i in range(n)]
    for _ in range(max(1, n // 50)):
        p = rng.randrange(n)
        if r[p] > 0:
            r[p] -= 1
elif mode == "lastonly":
    r = [rng.randint(0, small) for _ in range(n - k)] + [maxv] * k
    t = maxv
elif mode == "firstonly":
    r = [maxv] * k + [rng.randint(0, small) for _ in range(n - k)]
    t = maxv
else:
    r = [rng.randint(0, maxv) for _ in range(n)]
    if mode == "zero":
        t = 0
    elif mode == "none":
        t = min(10**9, max(window_totals(r)) // k + 1)
    else:
        w = sorted(window_totals(r))
        t = w[len(w) // 2] // k
print(n, k, t)
print(" ".join(map(str, r)))
