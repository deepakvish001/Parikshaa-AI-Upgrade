# Args: seed n maxv mode. Prints one test: "n", then the n prices a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and a[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 3 bytes per value), strictly falling tests use n up to 10^5 with prices below 10^6, and the
# tests with prices up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - every price uniform in 0..maxv
#   falling  - strictly falling prices (answer 0); needs maxv >= n - 1
#   rising   - prices never fall (answer n - 1)
#   flat     - every price the same (answer n - 1, only with <=)
#   inside   - dear prices at both ends, the best pair strictly inside
#   latemin  - prices fall slowly, the lowest price is near the end, with a small bump
#   twohills - falls, then rises a little, then falls: the answer pairs a valley with a later bump
#   ties     - prices from a tiny set, falling overall, so equal prices decide the answer
#   blip     - prices never rise, except one cheap buy day and one slightly dearer sell day far
#              after it, followed by cheaper prices: that inner pair is the answer (n >= 10)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "falling":
    a = sorted(rng.sample(range(0, maxv + 1), n), reverse=True)
elif mode == "rising":
    a = sorted(rng.randint(0, maxv) for _ in range(n))
elif mode == "flat":
    v = rng.randint(0, maxv)
    a = [v] * n
elif mode == "inside":
    # m falling prices at the start that are dearer than everything else, and m falling prices at
    # the end that are cheaper than everything else: neither end can be part of a pair (other
    # than i = j), so the best pair lies strictly inside.
    m = max(1, min(n // 10, maxv // 4))
    a = [rng.randint(m + 1, maxv - m - 1) for _ in range(n)]
    for k in range(m):
        a[k] = maxv - k
        a[n - 1 - k] = k
elif mode == "latemin":
    a = sorted((rng.randint(maxv // 4, maxv) for _ in range(n)), reverse=True)
    p = n - 1 - rng.randint(0, max(1, n // 50))
    a[p] = 0
    q = rng.randint(n // 3, n // 2)
    if q < n:
        a[n - 1] = max(a[n - 1], a[q])
elif mode == "twohills":
    third = n // 3
    part1 = sorted((rng.randint(maxv // 2, maxv) for _ in range(third)), reverse=True)
    part2 = sorted(rng.randint(0, maxv // 2) for _ in range(third))
    part3 = sorted((rng.randint(0, maxv // 2) for _ in range(n - 2 * third)), reverse=True)
    a = part1 + part2 + part3
elif mode == "blip" and n >= 10 and maxv >= 10:
    mid = maxv // 2
    p = rng.randint(n // 10, n // 5)
    s = rng.randint((7 * n) // 10, (4 * n) // 5)
    a = sorted((rng.randint(mid + 2, maxv) for _ in range(s)), reverse=True)
    a += sorted((rng.randint(0, mid - 1) for _ in range(n - s)), reverse=True)
    a[p] = mid
    a[s] = mid + 1
elif mode == "ties":
    vals = list(range(min(maxv, 5) + 1))
    a = []
    for k in range(n):
        level = len(vals) - 1 - (k * len(vals)) // n
        a.append(max(0, level - rng.randint(0, 1)))
else:
    a = [rng.randint(0, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
