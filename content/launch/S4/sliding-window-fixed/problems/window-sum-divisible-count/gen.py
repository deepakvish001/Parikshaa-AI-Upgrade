# Args: seed n k m r vmode. Prints one test: "n k m r", then the n daily results p[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |p[i]| <= 10^9, but 2 * 10^5 values of 11 bytes are far
# over the 900 KB input cap. So the tests with n near 2 * 10^5 use short values (vmode small / pos / neg / mid),
# and the tests with values near 10^9 (big / bigpos / bigneg) stop at 5 * 10^4 days.
# r: a number 0..m-1, or -1 = the remainder of a random window (so the count is not just 0),
#    or -2 = a remainder that no window has (when there is one; the count is 0),
#    or -3 = the remainder of the last window (catches a loop that stops 1 window early),
#    or -4 = the remainder of the first window (catches counting only after a day has left).
# vmode (the daily results):
#   small  - random in -9..9
#   pos    - random in 0..9 (every total is >= 0)
#   neg    - random in -9..0 (every total is <= 0: catches a negative % in C++ / Java)
#   mid    - random in -999..999
#   big    - random in -10^9..10^9
#   bigpos - 10^9 - (0..9): window totals pass 2^31 - 1 when k >= 3 (catches an int sum)
#   bigneg - -10^9 + (0..9)
#   zero   - every day 0
#   wave   - +v, -v, +v, ...: the totals of even k are 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, m, r = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
vmode = args[5] if len(args) > 5 else "small"
rng = random.Random(seed)
B = 10**9

if vmode == "small":
    p = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "pos":
    p = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "neg":
    p = [rng.randint(-9, 0) for _ in range(n)]
elif vmode == "mid":
    p = [rng.randint(-999, 999) for _ in range(n)]
elif vmode == "big":
    p = [rng.randint(-B, B) for _ in range(n)]
elif vmode == "bigpos":
    p = [B - rng.randint(0, 9) for _ in range(n)]
elif vmode == "bigneg":
    p = [-B + rng.randint(0, 9) for _ in range(n)]
elif vmode == "zero":
    p = [0] * n
elif vmode == "wave":
    v = rng.randint(1, 9)
    p = [v if i % 2 == 0 else -v for i in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

if r < 0:
    sums = []
    s = sum(p[:k])
    sums.append(s % m)
    for i in range(k, n):
        s += p[i] - p[i - k]
        sums.append(s % m)
    if r == -1:
        r = rng.choice(sums)
    elif r == -3:
        r = sums[-1]
    elif r == -4:
        r = sums[0]
    else:
        have = set(sums)
        free = [x for x in range(min(m, 50)) if x not in have]
        r = free[0] if free else sums[0]

sys.stdout.write(f"{n} {k} {m} {r}\n" + " ".join(map(str, p)) + "\n")
