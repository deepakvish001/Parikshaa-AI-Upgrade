# Args: seed n lo hi mode. Prints one test: "n", then the n daily amounts a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and |a[i]| up to 10^9, but 2 * 10^5 values of
# 12 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use values of at most
# 3 characters (lo..hi inside -99..999), and the tests with values near 10^9 keep n <= 7 * 10^4.
# Modes:
#   random - every amount uniform in lo..hi
#   const  - every amount is lo (lo = 10^9 makes a 64-bit sum without mod overflow)
#   alt    - amounts alternate lo, hi, lo, hi, ...
#   negmid - random in lo..hi, but the middle third is pushed down by 10^9 // 2 (big losses where
#            each amount is counted in the most stretches), clamped to -10^9
#   mirror - first half random in lo..hi, second half its mirror image negated (middle 0), then
#            a[0] lowered by 1: the huge terms cancel and the grand total is exactly -n
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "const":
    a = [lo] * n
elif mode == "alt":
    a = [lo if i % 2 == 0 else hi for i in range(n)]
elif mode == "negmid":
    a = [rng.randint(lo, hi) for _ in range(n)]
    for i in range(n // 3, 2 * n // 3):
        a[i] = max(-10**9, a[i] - 10**9 // 2)
elif mode == "mirror":
    a = [0] * n
    for i in range(n // 2):
        a[i] = rng.randint(lo, hi)
        a[n - 1 - i] = -a[i]
    a[0] = max(-10**9, a[0] - 1)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
