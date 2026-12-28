import math
import sys


def refuse(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
right = open(sys.argv[2]).read().split()
mine = open(sys.argv[3]).read().split()
if len(mine) != len(right):
    refuse("expected %d prices, got %d" % (len(right), len(mine)))
try:
    got = [float(v) for v in mine]
except ValueError:
    refuse("a price is not a number")
if not all(math.isfinite(v) and abs(v) < 1e9 for v in got):
    refuse("a price is not a finite number of a sane size")
curve = [float(v) for v in right]
at, done = 1, 0
for case in range(1, int(data[0]) + 1):
    n, q = int(data[at]), int(data[at + 1])
    at += 2 + 2 * n + q
    c, p = curve[done:done + q], got[done:done + q]
    done += q
    mean = sum(c) / q
    spread = sum((v - mean) ** 2 for v in c)
    miss = sum((u - v) ** 2 for u, v in zip(p, c))
    if miss > 0.05 * spread + 1e-6:
        refuse("case %d: the miss is %.1f%% of the spread, the bar is 5%%" % (case, 100 * miss / max(spread, 1e-9)))
sys.exit(0)
