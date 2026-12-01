# Args: seed n k maxv mode. Prints one test: "n k", then the n licence numbers a[1..n].
# Size note: the statement allows n up to 10^5 and a[i] up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv <= 999999 (at most 7 bytes
# per value), and the tests with values near 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - every value uniform in 1..maxv (maxv near k gives a mix of good and bad windows)
#   perm     - n different values from 1..maxv (maxv >= n): every window is good
#   periodic - a[i] = (i mod maxv) + 1: a window is good exactly when k <= maxv
#   same     - every value is maxv: no window is good when k >= 2
#   big      - values from 10^9 - maxv + 1 .. 10^9 (large keys, needs a map, not an array)
#   returns  - random, but each value comes back soon after it leaves the window (a counter that
#              forgets to erase a key at count 0 is caught again and again)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "perm":
    a = rng.sample(range(1, maxv + 1), n)
elif mode == "periodic":
    a = [i % maxv + 1 for i in range(n)]
elif mode == "same":
    a = [maxv] * n
elif mode == "big":
    a = [10**9 - rng.randrange(maxv) for _ in range(n)]
elif mode == "returns":
    a = []
    for i in range(n):
        if i >= k and rng.randrange(3) == 0:
            a.append(a[i - k])  # the value that just left comes right back
        else:
            a.append(rng.randint(1, maxv))
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
