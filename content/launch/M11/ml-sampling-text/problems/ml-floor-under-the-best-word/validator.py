import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import math
from bisect import bisect_left
t = ints(1, 1, 60)[0]
total_n = total_q = 0
for _ in range(t):
    n, q = ints(2, 1, 50000)
    need(q <= 20000, "q is at most 20000")
    total_n += n
    total_q += q
    s = [float(x) for x in line().split()]
    need(len(s) == n and all(-1000 <= x <= 1000 for x in s), "n scores from -1000 to 1000")
    top = max(s)
    gap = sorted(top - x for x in s)
    for _ in range(q):
        row = line().split()
        need(len(row) == 3, "temperature, floor, count")
        T, f, k = float(row[0]), float(row[1]), int(row[2])
        need(0.01 <= T <= 100 and (f == 1 or 0.001 <= f <= 0.99) and 1 <= k <= n, "a setting in its range")
        reach = T * math.log(1 / f)
        i = bisect_left(gap, reach)
        need(f == 1 or all(abs(gap[j] - reach) >= 1e-7 for j in (i - 1, i) if 0 <= j < n), "a word is too close to the floor")
need(total_n <= 50000 and total_q <= 20000, "the sums of n and q")

need(AT == len(DATA), "extra lines at the end")
