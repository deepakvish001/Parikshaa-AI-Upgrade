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


import numpy as np


def curves(y, rows, w):
    s, new, good = np.zeros(len(w)), 1 - w, ~np.isnan(y)
    count, want, kept = np.cumsum(good), {k: i for i, k in enumerate(rows)}, np.empty((len(rows), len(w)))
    for k in range(1, max(rows) + 1):
        if good[k - 1]:
            s *= w
            s += new * y[k - 1]
        if k in want:
            kept[want[k]] = s
    fade = w[None, :] ** count[np.array(rows) - 1][:, None]
    return np.stack([kept, kept / (1 - fade), kept + fade * y[0]])


def rising(count, n):
    row = list(ints(count, 1, n))
    need(row == sorted(set(row)), "rising row numbers")
    return row


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, r, q = ints(3, 1, 60000)
    need(n >= 2 and r <= 12 and q <= 12, "n, r or q out of range")
    total += n
    row = line().split()
    need(len(row) == n and row[0] != "nan", "n rows, the first with a loss")
    y = np.array(row, dtype=float)
    need(bool((np.isnan(y) | (np.abs(y) <= 1000)).all()), "a loss from -1000 to 1000")
    need(all(len(v.partition(".")[2]) <= 3 for v in row), "at most 3 decimals")
    steps = rising(r, n)
    told = np.array(line().split(), dtype=float)
    need(len(told) == r, "r points")
    rising(q, n)
    gap = np.sort(np.abs(curves(y, steps, np.arange(100, 1000) / 1000) - told[None, :, None]).max(axis=1).ravel())
    need(gap[0] <= 0.0005 + 1e-9 and gap[1] >= 0.001, "exactly one rule fits the points")
need(total <= 60000, "the sum of n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
