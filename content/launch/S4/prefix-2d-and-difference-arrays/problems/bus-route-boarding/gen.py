# Args: seed n m maxx mode. Prints one test: "n m", then m lines "l r x".
# Size note: the statement allows n and m up to 10^5 and x up to 1000, but 10^5 lines of
# "l r x" with 5-digit stops are about 1.6 MB, and 10^5 loads of 9 digits are about 1 MB of
# output, both over the 900 KB test cap. So the tests with n = 10^5 use m up to 9 * 10^4 with
# short lines (mode long: l is 1 digit, x is 1 digit) or m up to 5 * 10^4 with x up to 100, and
# the tests with the largest loads (up to 10^8) use a small n.
# Modes:
#   random - l <= r uniform on 1..n, x uniform in 1..maxx
#   long   - l in 1..9, r in n-9..n: every group rides almost the whole route (slow for the
#            direct add, which walks about n stops per group)
#   full   - every group is l = 1, r = n, x = maxx
#   tail   - every group ends at r = n (d[n + 1] is touched every time)
#   first  - every group is l = r = 1
#   point  - every group is a single stop, l = r
#   short  - groups of 1 to 3 stops
#   touch  - groups that start right after the previous one ends (r + 1 = next l)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxx = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
out = [f"{n} {m}"]
nxt = 1
for _ in range(m):
    x = rng.randint(1, maxx)
    if mode == "long":
        l, r = rng.randint(1, min(9, n)), rng.randint(max(1, n - 9), n)
        l = min(l, r)
    elif mode == "full":
        l, r, x = 1, n, maxx
    elif mode == "tail":
        l, r = rng.randint(1, n), n
    elif mode == "first":
        l = r = 1
    elif mode == "point":
        l = r = rng.randint(1, n)
    elif mode == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 2))
    elif mode == "touch":
        if nxt > n:
            nxt = 1
        l = nxt
        r = rng.randint(l, min(n, l + 3))
        nxt = r + 1
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
        l, r = min(a, b), max(a, b)
    out.append(f"{l} {r} {x}")
sys.stdout.write("\n".join(out) + "\n")
