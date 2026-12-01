# Args: seed t n vmode band. Prints one input: t, then t test cases ("n L R" and the n plot prices).
# n is the total of all the cases (it is split at random when t > 1, every case gets at least 1 plot).
# Size note: the stated limits are a sum of n up to 2 * 10^5 and prices up to 2 * 10^9, but 2 * 10^5
# prices of 10 digits would be about 2.2 MB, far over the 900 KB input cap. So the tests with 10^5 plots
# or more use short prices (vmode small/dup/tiny, up to 3 digits), and the tests with prices near 2 * 10^9
# (vmode big/max) stop at about 7 * 10^4 plots.
# vmode (the prices):
#   small - random in 1..999
#   tiny  - random in 1..9 (many equal prices)
#   dup   - 5 distinct prices in 1..999, repeated
#   mid   - random in 1..10^6
#   wide  - random in 1..2 * 10^9
#   big   - random in 1.5 * 10^9 .. 2 * 10^9: almost every pair sum passes 2^31 - 1
#   max   - every price is 2 * 10^9
#   same  - every price equal to one random value in 1..1000
# band (how L and R are chosen, from the pair sums of the case):
#   rand  - L and R are 2 real pair sums (so some pair sits exactly on L and on R)
#   all   - L = 1, R = 4 * 10^9: every pair counts
#   none  - a band that holds no pair sum
#   point - L = R = 1 real pair sum
#   low   - L = 1, R = 1 real pair sum
#   high  - L = 1 real pair sum, R = 4 * 10^9
#   self  - L and R chosen around 2 * a[i] for one i, a band where counting i = j shows up
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "small"
band = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
TOP = 4 * 10**9

# split total into t parts, each >= 1
if t == 1:
    sizes = [total]
else:
    cuts = sorted(rng.sample(range(1, total), t - 1))
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]


def prices(n):
    if vmode == "small":
        return [rng.randint(1, 999) for _ in range(n)]
    if vmode == "tiny":
        return [rng.randint(1, 9) for _ in range(n)]
    if vmode == "dup":
        pool = [rng.randint(1, 999) for _ in range(5)]
        return [rng.choice(pool) for _ in range(n)]
    if vmode == "mid":
        return [rng.randint(1, 10**6) for _ in range(n)]
    if vmode == "wide":
        return [rng.randint(1, 2 * 10**9) for _ in range(n)]
    if vmode == "big":
        return [rng.randint(15 * 10**8, 2 * 10**9) for _ in range(n)]
    if vmode == "max":
        return [2 * 10**9] * n
    if vmode == "same":
        v = rng.randint(1, 1000)
        return [v] * n
    raise SystemExit("unknown vmode " + vmode)


def pair_sum(a):
    if len(a) == 1:
        return 2 * a[0]
    i, j = rng.sample(range(len(a)), 2)
    return a[i] + a[j]


def choose(a):
    if band == "rand":
        x, y = pair_sum(a), pair_sum(a)
        return min(x, y), max(x, y)
    if band == "all":
        return 1, TOP
    if band == "none":
        s = sorted(a)
        lo = s[0] + s[1] if len(s) > 1 else 2 * s[0]
        hi = s[-1] + s[-2] if len(s) > 1 else 2 * s[0]
        if lo > 1:
            return 1, lo - 1
        return hi + 1, TOP
    if band == "point":
        x = pair_sum(a)
        return x, x
    if band == "low":
        return 1, pair_sum(a)
    if band == "high":
        return pair_sum(a), TOP
    if band == "self":
        v = 2 * rng.choice(a)
        return max(1, v - rng.randint(0, 3)), min(TOP, v + rng.randint(0, 3))
    raise SystemExit("unknown band " + band)


lines = [str(t)]
for n in sizes:
    a = prices(n)
    lo, hi = choose(a)
    lines.append(f"{n} {lo} {hi}")
    lines.append(" ".join(map(str, a)))
sys.stdout.write("\n".join(lines) + "\n")
