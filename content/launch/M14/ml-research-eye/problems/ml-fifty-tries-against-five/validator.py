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


def curve(x, again, top):
    """The average best for every budget from 1 to top."""
    x, n = np.sort(np.array(x)), len(x)
    i = np.arange(n + 1)
    low, out = i / n, []
    for size in range(1, top + 1):
        out.append((x * np.diff(low)).sum())
        if size < top:
            low = low * i / n if again else low * np.maximum(i - size, 0) / (n - size)
    return np.array(out)


t = ints(1, 1, 60)[0]
total = budgets = 0
for _ in range(t):
    n, m, again, top, b = ints(5, 0, 2000)
    need(n >= 1 and m >= 1 and again <= 1 and 1 <= b <= top, "sizes")
    need(again == 1 or top <= min(n, m), "different trials: top is at most n and m")
    total += n + m
    budgets += top
    need(total <= 4000 and budgets <= 2000, "sums of sizes")
    curves = []
    for k in (n, m):
        row = line().split()
        need(len(row) == k and all(0 <= float(v) <= 100 and len(v.partition(".")[2]) <= 2 for v in row), "scores from 0 to 100 with at most 2 decimals")
        curves.append(curve([float(v) for v in row], again, top))
    gap = np.abs(curves[0] - curves[1])
    need(np.abs(gap - 0.000001).min() >= 0.0000001, "a gap is too close to a limit")

need(AT == len(DATA), "extra lines at the end")
