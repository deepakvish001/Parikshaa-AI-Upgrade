import sys
import numpy as np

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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, cut = ints(3, 1, 1000)
    need(d <= 250 and d <= n and cut <= d, "sizes out of range")
    total += n * d
    rows = []
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1, "d numbers and y")
        need(all(-100 <= v <= 100 for v in row[:d]) and -500 <= row[d] <= 500, "a value out of range")
        rows.append(row[:d])
    X = np.array(rows)
    size = np.sqrt((X * X).sum(axis=0))
    need(size.min() > 0, "a column of zeros")
    s = np.linalg.svd(X / size, compute_uv=False)
    need(s[-1] > s[0] / 1000, "the columns are not independent, or nearly not")
need(total <= 100000, "the sum of n d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
