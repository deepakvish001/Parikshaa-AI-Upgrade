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
    row = line().split()
    need(len(row) == 4, "n m slack widest")
    n, m, slack, widest = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(3 <= n <= 20000 and 1 <= m <= 200, "n from 3, m from 1 to 200")
    need(0.01 <= slack <= 100 and 1 <= widest <= 5000, "slack and widest in their limits")
    total += n
    s = np.array([ints(2, -1000000, 1000000) for _ in range(n)], dtype=np.int64)
    for _ in range(m):
        i, j, k = ints(3, 0, n - 1)
        d = s - s[i]
        u, v = [int(q) for q in d[j]], [int(q) for q in d[k]]
        cross = 2 * (u[0] * v[1] - u[1] * v[0])
        if cross:
            uu, vv = u[0] ** 2 + u[1] ** 2, v[0] ** 2 + v[1] ** 2
            cx, cy = (uu * v[1] - vv * u[1]) / cross, (vv * u[0] - uu * v[0]) / cross
            r = (cx * cx + cy * cy) ** 0.5
            need(abs(r - widest) > 1e-9, "a radius is too close to widest")
            if r < widest:
                gap = np.abs(np.abs(np.hypot(d[:, 0] - cx, d[:, 1] - cy) - r) - slack)
                need(float(gap.min()) > 1e-9, "a stone is too close to the edge of support")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
