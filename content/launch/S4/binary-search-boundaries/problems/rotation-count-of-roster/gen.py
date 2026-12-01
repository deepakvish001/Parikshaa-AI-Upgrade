# Args: seed T n maxv kmode [sizemode]. Prints one test: T, then T charts (n, then the n staff numbers).
# Each chart is n different numbers from 1..maxv in increasing order, turned right k times (0 <= k < n).
# Size note: the sum of n is at most 10^5 and numbers are at most 10^6 (at most 8 bytes with the space), so the
# largest test is about 800 KB.
# kmode:  random - k uniform in 0..n-1;  zero - k = 0 (not turned);  last - k = n - 1;  one - k = 1;
#         half - k = n // 2;  mix - cycles through zero, last, one, random
# sizemode: fixed (default) - every chart has n lines;  mixed - every chart has 1..n lines (the sum stays <= T * n)
import random
import sys

args = sys.stdin.readline().split()
seed, T, n, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
kmode = args[4] if len(args) > 4 else "random"
sizemode = args[5] if len(args) > 5 else "fixed"
rng = random.Random(seed)
print(T)
for t in range(T):
    m = n if sizemode == "fixed" else rng.randint(1, n)
    b = sorted(rng.sample(range(1, maxv + 1), m))
    mode = kmode if kmode != "mix" else ["zero", "last", "one", "random"][t % 4]
    if mode == "zero":
        k = 0
    elif mode == "last":
        k = m - 1
    elif mode == "one":
        k = 1 % m
    elif mode == "half":
        k = m // 2
    else:
        k = rng.randint(0, m - 1)
    a = b[m - k:] + b[:m - k]  # turned right k times: a[k] is the smallest
    print(m)
    print(" ".join(map(str, a)))
