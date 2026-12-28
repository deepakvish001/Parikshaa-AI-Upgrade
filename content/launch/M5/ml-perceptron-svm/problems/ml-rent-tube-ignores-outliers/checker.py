import math
import sys


def refuse(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
right = open(sys.argv[2]).read().split()
mine = open(sys.argv[3]).read().split()
if len(mine) != len(right):
    refuse("expected %d rents, got %d" % (len(right), len(mine)))
try:
    got = [float(v) for v in mine]
except ValueError:
    refuse("a rent is not a number")
if not all(math.isfinite(v) and abs(v) < 1e9 for v in got):
    refuse("a rent is not a finite number of a sane size")
rule = [float(v) for v in right]
at, done = 1, 0
for case in range(1, int(data[0]) + 1):
    n, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
    tube = float(data[at + 3])
    at += 4 + n * (d + 1) + q * d
    miss = sum(abs(u - v) for u, v in zip(got[done:done + q], rule[done:done + q])) / q
    done += q
    if miss > 2 * tube + 1e-3:
        refuse("case %d: the average miss is %.3f, the bar is %.3f" % (case, miss, 2 * tube))
sys.exit(0)
