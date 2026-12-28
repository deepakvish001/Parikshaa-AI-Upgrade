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
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "m, n, r and the line")
    m, n, r, level = int(row[0]), int(row[1]), int(row[2]), float(row[3])
    need(m >= 1 and n >= 1 and 1 <= r <= 60000 and 0 <= level <= 16, "sizes in range")
    total += m * n
    need(total <= 60000, "the sum of m times n is at most 60000")
    for _ in range(m):
        p = [float(x) for x in line().split()]
        need(len(p) == n and all(0 <= x <= 1 for x in p) and abs(sum(p) - 1) < 1e-9, "n chances that add up to 1")
        h = sum(-x * math.log2(x) for x in p if x > 0)
        need(abs(h - level) >= 0.00001 or (h == level and all(x in (0, 0.25, 0.5, 1) for x in p)), "no entropy almost on the line")

need(AT == len(DATA), "extra lines at the end")
