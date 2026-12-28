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
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, k, d, batch = ints(4, 1, 20000)
    need(k <= 20 and d <= 4 and batch <= n, "k is at most 20, d at most 4 and batch at most n")
    total += n
    rows = []
    for _ in range(n + k):
        row = line().split()
        need(len(row) == d and all(-100 <= float(v) <= 100 for v in row), "d numbers from -100 to 100")
        need(all(len(v.partition(".")[2]) <= 3 for v in row), "at most 3 decimals")
        rows.append([float(v) for v in row])
    calls, c = np.array(rows[:n]), np.array(rows[n:])
    m = [0] * k
    for at in range(0, n, batch):
        part = calls[at:at + batch]
        far = ((part[:, None, :] - c[None, :, :]) ** 2).sum(axis=2)
        who = far.argmin(axis=1)
        twin = (c[:, None, :] == c[None, :, :]).all(axis=2)
        close = far - far.min(axis=1)[:, None] <= 0.000001
        need(not (close & ~twin[who]).any(), "a near-tie decides a choice")
        for x, j in zip(part, who):
            m[j] += 1
            c[j] += (x - c[j]) / m[j]
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
