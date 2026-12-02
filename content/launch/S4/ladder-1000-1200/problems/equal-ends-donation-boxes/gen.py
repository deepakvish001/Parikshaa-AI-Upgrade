# Args: seed n maxv mode. Prints one test: n, then the n box amounts a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and amounts up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 999
# (at most 4 bytes per value), and the tests with amounts up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random  - every amount uniform in 1..maxv (with large maxv the answer is usually small or 0)
#   ones    - every amount is 1: the answer is n // 2
#   meet    - the first half and the second half hold the same amounts in a different order, so
#             the best fair split uses every box (n is made even)
#   mirror  - the second half is the first half reversed: equal totals at every step, and
#             teams that may cross find much larger "fair" totals
#   block   - a random front block, a random middle, and the front block shuffled at the back
#   tiny    - amounts in 1..3, many fair splits
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def r():
    return rng.randint(1, maxv)


if mode == "ones":
    a = [1] * n
elif mode == "meet":
    h = n // 2
    left = [r() for _ in range(h)]
    right = left[:]
    rng.shuffle(right)
    a = left + right
    n = len(a)
elif mode == "mirror":
    h = n // 2
    left = [r() for _ in range(h)]
    mid = [r()] if n % 2 else []
    a = left + mid + left[::-1]
elif mode == "block":
    h = rng.randint(1, max(1, n // 3))
    left = [r() for _ in range(h)]
    right = left[:]
    rng.shuffle(right)
    mid = [r() for _ in range(n - 2 * h)]
    a = left + mid + right
    n = len(a)
elif mode == "tiny":
    a = [rng.randint(1, 3) for _ in range(n)]
else:
    a = [r() for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
