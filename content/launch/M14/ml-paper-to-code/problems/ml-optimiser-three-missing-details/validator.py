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


def paths(steps, lr, b1, b2, eps, wd, a, b, x0):
    raw = np.arange(8)[:, None] & 4 > 0
    inside = np.arange(8)[:, None] & 2 > 0
    dec = np.arange(8)[:, None] & 1 > 0
    x = np.tile(x0, (8, 1))
    m, v = np.zeros_like(x), np.zeros_like(x)
    out = np.empty((steps, 8))
    for k in range(1, steps + 1):
        g = a * (x - b) + np.where(dec, 0, wd * x)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        top = np.where(raw, m, m / (1 - b1 ** k))
        low = np.where(raw, v, v / (1 - b2 ** k))
        div = np.where(inside, np.sqrt(low + eps), np.sqrt(low) + eps)
        x = x - lr * (top / div + np.where(dec, wd * x, 0))
        out[k - 1] = 0.5 * ((x - b) ** 2 * a).sum(axis=1)
    return out, x


def steady(p, x, q, y):
    """A start moved by 1e-9 moves no loss and no x by more than 1e-7."""
    return (np.abs(p - q) <= 1e-7 * np.maximum(1, np.abs(p))).all() and (np.abs(x - y) <= 1e-7).all()


def reals(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %g to %g" % (count, lo, hi))
    return np.array(row, dtype=float)


def rising(row):
    need(len(row) >= 1 and row == sorted(set(row)) and row[0] >= 1 and row[-1] <= 1000, "rising step numbers from 1 to 1000")


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    d = ints(1, 1, 2000)[0]
    lr, b1, b2, eps, wd = reals(5, 0, 1)
    need(0.001 <= lr <= 0.5 and b1 <= 0.99 and 0.5 <= b2 <= 0.999, "lr, b1 or b2 out of range")
    need(0.0001 <= eps <= 0.5 and 0.001 <= wd, "eps or wd out of range")
    a, b, x0 = reals(d, 0, 10), reals(d, -5, 5), reals(d, -5, 5)
    row = [int(v) for v in line().split()]
    seen = row[1:]
    need(row[0] == len(seen) <= 10, "r reported steps")
    rising(seen)
    told = reals(len(seen), 0, 1e9)
    asked = ints(ints(1, 1, 10)[0], 1, 1000)
    rising(list(asked))
    total += d * max(seen[-1], asked[-1])
    last = max(seen[-1], asked[-1])
    path, x = paths(last, lr, b1, b2, eps, wd, a, b, x0)
    need(steady(path, x, *paths(last, lr, b1, b2, eps, wd, a, b, x0 + 1e-9)), "the runs are steady")
    gap = np.sort(np.abs(path[np.array(seen) - 1] - told[:, None]).max(axis=0))
    need(gap[0] < 1e-7 and gap[1] >= 0.001, "exactly one reading fits the reported losses")
need(total <= 2000000, "the sum of d times steps is at most 2000000")

need(AT == len(DATA), "extra lines at the end")
