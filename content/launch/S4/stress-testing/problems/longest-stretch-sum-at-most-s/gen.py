# Args: seed n vmode smode. Prints one test: "n S", then the n daily values a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 11 bytes
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# values (vmode digit/pos/neg/small/dip), and the tests with 10-digit values stop at a few thousand days.
# vmode (the daily values):
#   digit - random in -9..9
#   small - random in -3..3
#   pos   - random in 0..9 (no negative day: the sliding window is right here)
#   neg   - random in -9..0
#   big   - random in -10^9..10^9 (prefix sums pass 2^31 - 1)
#   max   - every day 10^9
#   min   - every day -10^9
#   dip   - blocks of large positive days, each followed by a negative day that pulls the total back
#           (a window that drops days from the left on every overshoot loses the long stretch)
#   wave  - +v, -v, +v, -v, ...
#   head  - first half random in -9..-1, second half all 9: with S = 0 the longest stretch starts on
#           day 1 (catches a prefix search that forgets the empty prefix before day 1)
# smode (the limit S):
#   rand  - random in -3V..3V, V the largest value size of the vmode
#   exact - S is the total of a random stretch (totals equal to S become common)
#   zero  - S = 0
#   high  - S = 10^15 (the whole record fits)
#   low   - S = -10^15 (nothing fits)
#   neg   - random in -3V..-1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
smode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
B = 10**9

if vmode == "digit":
    a, V = [rng.randint(-9, 9) for _ in range(n)], 9
elif vmode == "small":
    a, V = [rng.randint(-3, 3) for _ in range(n)], 3
elif vmode == "pos":
    a, V = [rng.randint(0, 9) for _ in range(n)], 9
elif vmode == "neg":
    a, V = [rng.randint(-9, 0) for _ in range(n)], 9
elif vmode == "big":
    a, V = [rng.randint(-B, B) for _ in range(n)], B
elif vmode == "max":
    a, V = [B] * n, B
elif vmode == "min":
    a, V = [-B] * n, B
elif vmode == "dip":
    a, V = [], 9
    while len(a) < n:
        k = rng.randint(1, 4)
        a += [rng.randint(1, 9) for _ in range(k)] + [-9]
    a = a[:n]
elif vmode == "head":
    a, V = [rng.randint(-9, -1) for _ in range(n // 2)] + [9] * (n - n // 2), 9
elif vmode == "wave":
    v = rng.randint(1, B)
    a, V = [v if i % 2 == 0 else -v for i in range(n)], B
else:
    raise SystemExit("unknown vmode " + vmode)

if smode == "rand":
    S = rng.randint(-3 * V, 3 * V)
elif smode == "exact":
    l = rng.randint(0, n - 1)
    r = rng.randint(l, n - 1)
    S = sum(a[l:r + 1])
elif smode == "zero":
    S = 0
elif smode == "high":
    S = 10**15
elif smode == "low":
    S = -10**15
elif smode == "neg":
    S = rng.randint(-3 * V, -1)
else:
    raise SystemExit("unknown smode " + smode)

sys.stdout.write(f"{n} {S}\n" + " ".join(map(str, a)) + "\n")
