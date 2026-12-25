# Args: seed n smode dmode kmode [S] [D]. Prints one test: "n k", then n lines "s[i] d[i]".
# s is sorted (non-decreasing) and drawn from -S..S (S <= 10^9); d is sorted and drawn from 0..D (D <= 10^9).
# Size note: n = 3 * 10^4 lines of "-1000000000 1000000000" are about 690 KB, so every stated limit fits in 1 test.
# smode (base prices):
#   rand  - random values in -S..S, sorted
#   neg   - random values in -S..-1, sorted (every base price is below zero)
#   pos   - random values in 0..S, sorted
#   same  - all equal to 1 random value
#   few   - only 3 different values (many equal prices)
#   max   - all equal to S
#   min   - all equal to -S
# dmode (extra-night prices):
#   rand  - random values in 0..D, sorted
#   zero  - all 0 (every row is flat)
#   same  - all equal to 1 random value in 1..D
#   max   - all equal to D
#   small - random values in 0..3, sorted (many equal prices across rows)
# kmode: an integer (used as is), or
#   gend  - k = number of prices at most the price of a random cell (the last place of its ties)
#   gnext - k = that number + 1 (the first place of the next price)
#   one   - k = 1          last  - k = n * n        half - k = n * n // 2
#   rand  - random k in 1..n * n
#   low   - random k in 1..n   high - random k in n * n - n + 1..n * n
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
smode = args[2] if len(args) > 2 else "rand"
dmode = args[3] if len(args) > 3 else "rand"
kmode = args[4] if len(args) > 4 else "rand"
S = int(args[5]) if len(args) > 5 else 10**9
D = int(args[6]) if len(args) > 6 else 10**9
rng = random.Random(seed)

if smode == "rand":
    s = [rng.randint(-S, S) for _ in range(n)]
elif smode == "neg":
    s = [rng.randint(-S, -1) for _ in range(n)]
elif smode == "pos":
    s = [rng.randint(0, S) for _ in range(n)]
elif smode == "same":
    s = [rng.randint(-S, S)] * n
elif smode == "few":
    vals = [rng.randint(-S, S) for _ in range(3)]
    s = [rng.choice(vals) for _ in range(n)]
elif smode == "max":
    s = [S] * n
elif smode == "min":
    s = [-S] * n
else:
    raise SystemExit("unknown smode " + smode)
s.sort()

if dmode == "rand":
    d = [rng.randint(0, D) for _ in range(n)]
elif dmode == "zero":
    d = [0] * n
elif dmode == "same":
    d = [rng.randint(1, max(1, D))] * n
elif dmode == "max":
    d = [D] * n
elif dmode == "small":
    d = [rng.randint(0, 3) for _ in range(n)]
else:
    raise SystemExit("unknown dmode " + dmode)
d.sort()

nn = n * n
if kmode == "one":
    k = 1
elif kmode == "last":
    k = nn
elif kmode == "half":
    k = max(1, nn // 2)
elif kmode == "rand":
    k = rng.randint(1, nn)
elif kmode in ("gend", "gnext"):
    i = rng.randrange(n)
    x = s[i] + rng.randrange(n) * d[i]
    k = 0
    for a, b in zip(s, d):
        if x >= a:
            k += n if b == 0 else min(n, (x - a) // b + 1)
    if kmode == "gnext":
        k = min(nn, k + 1)
elif kmode == "low":
    k = rng.randint(1, n)
elif kmode == "high":
    k = rng.randint(nn - n + 1, nn)
else:
    k = max(1, min(nn, int(kmode)))

sys.stdout.write(f"{n} {k}\n" + "\n".join(f"{a} {b}" for a, b in zip(s, d)) + "\n")
