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
size = work = 0


def number(text, lo, hi, places):
    v = float(text)
    need(lo <= v <= hi and len(text.partition(".")[2]) <= places, "a number in its limits")
    return v


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "d, m, n, s and room")
    d, m, n, s = [int(v) for v in head[:4]]
    room = number(head[4], 0, 100000, 4)
    need(1 <= d <= 30 and 1 <= m <= 1000 and 1 <= n <= 1000 and 1 <= s <= 1000, "the sizes are in the limits")
    size += (m + n) * d
    work += s * d
    need(size <= 60000 and work <= 60000, "the sums of the sizes are at most 60000")
    row = line().split()
    need(len(row) == d, "d old weights")
    w0 = np.array([number(v, -10, 10, 2) for v in row])
    tables = []
    for count in (m, n):
        rows = np.array([ints(d + 1, -100, 100) for _ in range(count)], dtype=float)
        need(np.abs(rows[:, :d]).max() <= 5, "ticket numbers from -5 to 5")
        tables.append((rows[:, :d], rows[:, d]))
    (xo, yo), (xn, yn) = tables
    need(bool((xo != 0).any(axis=0).all()), "every old column is used")
    row = line().split()
    need(len(row) == s, "s strengths")
    lams = [number(v, 0.01, 1000, 2) for v in row]
    need(len(set(lams)) == s, "the strengths are different")
    use = np.mean(xo ** 2, axis=0)
    gram, pull = xn.T @ xn / n, xn.T @ yn / n
    limit = np.mean((xo @ w0 - yo) ** 2) / 2 + room
    for lam in lams:
        w = np.linalg.solve(gram + lam * np.diag(use), pull + lam * use * w0)
        need(abs(np.mean((xo @ w - yo) ** 2) / 2 - limit) > 0.000001, "no old loss is too close to the limit")

need(AT == len(DATA), "extra lines at the end")
