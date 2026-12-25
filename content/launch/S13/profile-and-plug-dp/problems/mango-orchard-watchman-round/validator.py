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


r, c = ints(2, 1, 25)
need(c <= 5, "c is out of range")
huts = 0
for _ in range(r):
    row = line()
    need(len(row) == c and all(x in ".*#" for x in row), "a bad row of the map")
    huts += row.count("*")
need(huts >= 1, "there must be a hut")
if c > 1:
    for _ in range(r):
        ints(c - 1, 1, 10**9)
for _ in range(r - 1):
    ints(c, 1, 10**9)

need(AT == len(DATA), "extra lines at the end")
