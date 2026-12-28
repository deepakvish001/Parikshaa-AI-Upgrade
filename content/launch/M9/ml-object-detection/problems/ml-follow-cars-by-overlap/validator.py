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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "F line max_age min_hits")
    f = int(row[0])
    need(1 <= f <= 400 and 0.05 <= float(row[1]) <= 0.95 and 0 <= int(row[2]) <= 30 and 1 <= int(row[3]) <= 10, "a setting is out of range")
    for _ in range(f):
        m = ints(1, 0, 120)[0]
        total += m
        for _ in range(m):
            a, b, c, d = ints(4, 0, 2000)
            need(a < c and b < d, "a box has a positive width and height")
need(total <= 12000, "the sum of m is at most 12000")

need(AT == len(DATA), "extra lines at the end")
