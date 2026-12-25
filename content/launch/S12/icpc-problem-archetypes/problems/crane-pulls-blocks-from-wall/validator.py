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


n, q = ints(2, 1, 30000)
rows = {}
items = []
for _ in range(n):
    h, l, r = ints(3, 0, 10**9)
    need(1 <= h <= n and l < r, "layer out of range or empty block")
    items.append((h, l, r))
    rows.setdefault(h, []).append((l, r))
for _ in range(q):
    ints(1, 1, n)
from bisect import bisect_left, bisect_right
lows, highs = {}, {}
for h, row in rows.items():
    row.sort()
    need(all(row[k][1] <= row[k + 1][0] for k in range(len(row) - 1)), "blocks of one layer overlap")
    lows[h] = [p[0] for p in row]
    highs[h] = [p[1] for p in row]
for h, l, r in items:
    if h > 1:
        need(h - 1 in rows, "a block has nothing below")
        a = bisect_right(highs[h - 1], l)
        z = bisect_left(lows[h - 1], r) - 1
        need(a <= z and 2 * max(l, lows[h - 1][a]) <= l + r <= 2 * min(r, highs[h - 1][z]), "a block is not stable at the start")

need(AT == len(DATA), "extra lines at the end")
